
const http = require("http");
const { spawn } = require("child_process");

const RUST_PORT = 8976;
const RUST_HOST = "127.0.0.1";

const IDLE_TIMEOUT = 10 * 60 * 1000; // 10 minutes
const STARTUP_TIMEOUT = 15000;
const SHUTDOWN_TIMEOUT = 5000;

let rust = null;
let starting = null;
let idleTimer = null;
let activeRequests = 0;
let stopping = false;

// Start Rust application if not already running.
function startRust() {
    if (rust && rust.exitCode === null && !rust.killed) {
        return starting || Promise.resolve();
    }

    if (starting) return starting;

    stopping = false;
    clearTimeout(idleTimer);

    starting = new Promise((resolve, reject) => {
        console.log("Starting Rust application...");

        const child = spawn("./rust-laravel", [], {
            cwd: __dirname,
            env: {
                ...process.env,
                SERVER_PORT: String(RUST_PORT)
            },
            stdio: ["ignore", "inherit", "inherit"]
        });

        rust = child;

        let settled = false;

        const startupDeadline = Date.now() + STARTUP_TIMEOUT;

        function fail(err) {
            if (settled) return;
            settled = true;

            if (rust === child) rust = null;

            reject(err);
        }

        child.on("error", (err) => {
            console.error("Rust startup error:", err);
            fail(err);
        });

        child.on("exit", (code, signal) => {
            console.log("Rust exited:", { code, signal });

            if (rust === child) rust = null;

            if (!settled) {
                fail(new Error("Rust exited before becoming ready"));
            }
        });

        function checkHealth() {
            if (settled) return;

            if (rust !== child) {
                return fail(new Error("Rust process is no longer active"));
            }

            if (Date.now() > startupDeadline) {
                child.kill("SIGTERM");
                return fail(new Error("Rust startup timeout"));
            }

            const req = http.get(
                `http://${RUST_HOST}:${RUST_PORT}/health`,
                (res) => {
                    res.resume();

                    if (res.statusCode === 200) {
                        settled = true;
                        console.log("Rust application is ready");
                        resolve();
                    } else {
                        setTimeout(checkHealth, 250);
                    }
                }
            );

            req.setTimeout(1000, () => req.destroy());
            req.on("error", () => {
                if (!settled) {
                    setTimeout(checkHealth, 250);
                }
            });
        }

        checkHealth();
    }).finally(() => {
        starting = null;
    });

    return starting;
}

// Reset idle shutdown timer.
function resetIdleTimer() {
    clearTimeout(idleTimer);

    if (activeRequests > 0 || !rust) return;

    idleTimer = setTimeout(() => {
        if (activeRequests === 0) {
            stopRust();
        }
    }, IDLE_TIMEOUT);
}

// Stop Rust gracefully.
function stopRust() {
    if (!rust || stopping || activeRequests > 0) return;

    stopping = true;
    clearTimeout(idleTimer);

    const child = rust;

    console.log("Idle timeout reached. Stopping Rust...");

    const forceKill = setTimeout(() => {
        if (rust === child) {
            console.error("Force killing Rust process");
            child.kill("SIGKILL");
        }
    }, SHUTDOWN_TIMEOUT);

    child.once("exit", () => {
        clearTimeout(forceKill);

        if (rust === child) rust = null;

        stopping = false;

        console.log("Rust application stopped");
    });

    child.kill("SIGTERM");
}

// HTTP server and reverse proxy.
const server = http.createServer(async (req, res) => {
    activeRequests++;
    clearTimeout(idleTimer);

    let completed = false;

    function requestFinished() {
        if (completed) return;
        completed = true;

        activeRequests--;
        resetIdleTimer();
    }

    res.on("finish", requestFinished);
    res.on("close", requestFinished);

    try {
        await startRust();

        const proxy = http.request({
            hostname: RUST_HOST,
            port: RUST_PORT,
            path: req.url,
            method: req.method,
            headers: req.headers
        }, (response) => {
            res.writeHead(response.statusCode, response.headers);
            response.pipe(res);
        });

        proxy.on("error", (err) => {
            console.error("Rust proxy error:", err);

            if (!res.headersSent) {
                res.writeHead(502);
            }

            res.end("Rust application unavailable");
        });

        req.pipe(proxy);

    } catch (err) {
        console.error("Request handling error:", err);

        if (!res.headersSent) {
            res.writeHead(503);
        }

        res.end("Rust application is starting or unavailable");
    }
});

// Keep Node.js running.
server.listen(process.env.PORT || 3000, () => {
    console.log("Node.js wrapper listening");
});

// Graceful Node.js shutdown.
let shuttingDown = false;

function shutdown() {
    if (shuttingDown) return;
    shuttingDown = true;

    console.log("Shutting down Node and Rust...");

    clearTimeout(idleTimer);

    server.close(() => {
        console.log("Node HTTP server closed");
    });

    if (rust) {
        const child = rust;

        const forceKill = setTimeout(() => {
            child.kill("SIGKILL");
        }, SHUTDOWN_TIMEOUT);

        child.once("exit", () => {
            clearTimeout(forceKill);
            process.exit(0);
        });

        child.kill("SIGTERM");
    } else {
        process.exit(0);
    }
}

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
