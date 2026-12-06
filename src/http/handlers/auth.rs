use crate::http::handlers::dashboard;
use crate::models::User;
use laravel::{
    auth::Auth,
    hash::Password,
    inertia::{self, Page, props},
    model::create,
    prelude::*,
    validation::Valid,
};

pub async fn show_register() -> Page {
    inertia::render("Register", props! {})
}

#[laravel::input(fills = User)]
#[validate(anyone)]
pub struct RegisterForm {
    #[validate(required, max_length(50))]
    name: String,
    #[validate(required, max_length(63), email, unique(User::email))]
    email: String,
    #[validate(required, max_length(20), confirmed, min_length(8))]
    password: Password,
}
// this is for handling the post request for register
pub async fn register(auth: Auth<User>, Valid(form): Valid<RegisterForm>) -> laravel::Result<Redirect> {
    let user = create!(User {
        name: &form.name,
        email: &form.email,
        password: &form.password,
    })
    .await?;

    auth.login(&user).await?;

    Ok(Redirect::to("/users"))
}

#[laravel::auth::page(login)]
pub async fn show_login() -> Page {
    inertia::render("Login", props! {})
}

#[laravel::input]
#[validate(anyone)]
pub struct LoginForm {
    #[validate(required, max_length(63), email, exists(User::email))]
    email: String,
    #[validate(required, max_length(20))]
    password: Password,
}

pub async fn login(auth: Auth<User>, Valid(form): Valid<LoginForm>) -> laravel::Result<Redirect> {
    auth.attempt(&form.email, &form.password).await?;

    Ok(redirect!(dashboard::index))
}

pub async fn logout(auth: Auth<User>) -> laravel::Result<Redirect> {
    auth.logout().await?;
    Ok(Redirect::to("dashboard"))
}
