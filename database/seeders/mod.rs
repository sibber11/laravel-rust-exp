use crate::models::Todo;
use laravel::db::seeder;

#[seeder(default, without_events)]
pub async fn database() -> laravel::Result<()> {
    // User::factory().count(10).create().await?;

    // create!(User::factory() {
    //     name: "Test User",
    //     email: "test@example.com",
    // })
    // .await?;

    Todo::factory().count(10).create().await?;

    Ok(())
}
