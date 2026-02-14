import type { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable('station_details', (table) => {
    table.increments('id').primary();
    table.string('station_id', 20).notNullable();
    table.jsonb('detail_data').notNullable();
    table.timestamp('recorded_at', { useTz: true }).notNullable();
    table.timestamp('fetched_at', { useTz: true }).defaultTo(knex.fn.now());
    table.unique(['station_id', 'recorded_at']);
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists('station_details');
}
