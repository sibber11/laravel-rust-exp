use laravel::{
    auth::{Authenticate, RedirectIfAuthenticated},
    inertia::{self, Page, props},
    prelude::*,
};

use crate::{
    http::handlers::{auth, dashboard, todos, welcome},
    models::User,
};

pub fn routes(route: &mut Router) {
    route.get("/", welcome::show);

    route.get("/todos", todos::index);
    route.post("/todos", todos::store);
    route.delete("/todos/{todo}", todos::destroy);

    route
        .get("/register", auth::show_register)
        .middleware(RedirectIfAuthenticated);
    route.post("/register", auth::register);
    route
        .get("/login", auth::show_login)
        .middleware(RedirectIfAuthenticated);
    route.post("/login", auth::login);

    route
        .get("/users", async || -> laravel::Result<Page> {
            let users = User::all().await?;
            Ok(inertia::render("Users", props! {users}))
        })
        .middleware(Authenticate);
    route.post("/logout", auth::logout);
    //
    route.get("/dashboard", dashboard::index).middleware(Authenticate);

    route.fallback(async || laravel::abort(404));
}
