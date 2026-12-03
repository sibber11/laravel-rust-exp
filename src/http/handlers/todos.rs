use laravel::{
    inertia::{self, Page, props},
    model::create,
    prelude::*,
};

use crate::models::Todo;

pub async fn index() -> laravel::Result<Page> {
    let todos = Todo::all().await?;

    Ok(inertia::render("Todos", props! {todos}))
}

pub async fn destroy(todo: Todo) -> laravel::Result<Redirect> {
    todo.delete().await?;

    Ok(Redirect::back())
}

#[laravel::input(fills = Todo)]
#[validate(anyone)]
pub struct NewTodo {
    #[validate(required)]
    title: String,
    #[validate(required)]
    body: String,
}

pub async fn store(Valid(todo): Valid<NewTodo>) -> laravel::Result<Redirect> {
    create!(Todo {
        is_published: true,
        ..todo
    })
    .await?;

    Ok(Redirect::back())
}
