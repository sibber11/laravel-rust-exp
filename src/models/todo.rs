use laravel::model::{Faker, IntoCreate, create, factory, model};

#[model]
pub struct Todo {
    id: i64,
    title: String,
    body: String,
    is_published: bool,
}

#[factory(Todo)]
pub struct TodoFactory;

impl TodoFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Todo> {
        create!(Todo {
            title: fake.sentence(),
            body: fake.sentence(),
            is_published: false
        })
    }
}
