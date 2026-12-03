use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("todos", |table| {
            table.id();
            table.string("title");
            table.string("body");
            table.boolean("is_published");
            table.timestamps();
        })
        .await
}
