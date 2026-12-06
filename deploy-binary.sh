#!/usr/bin/env bash
set -euo pipefail

REMOTE="${REMOTE:-sibberco@sibber.com.bd}"
REMOTE_DIR="${REMOTE_DIR:-rust.sibber.com.bd/rust-laravel}"
LOCAL_BIN="${LOCAL_BIN:-target/x86_64-unknown-linux-musl/release/rust-laravel}"

if [ ! -f "$LOCAL_BIN" ]; then
  echo "missing local binary: $LOCAL_BIN" >&2
  exit 1
fi

BIN_NAME="$(basename "$LOCAL_BIN")"

echo "deploy $LOCAL_BIN -> $REMOTE:$REMOTE_DIR/$BIN_NAME"

ssh "$REMOTE" "mkdir -p '$REMOTE_DIR'"
scp "$LOCAL_BIN" "$REMOTE:$REMOTE_DIR/$BIN_NAME.tmp"
ssh "$REMOTE" "mv '$REMOTE_DIR/$BIN_NAME.tmp' '$REMOTE_DIR/$BIN_NAME' && chmod +x '$REMOTE_DIR/$BIN_NAME'"

echo "done"
