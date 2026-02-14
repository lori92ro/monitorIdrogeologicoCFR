import type { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable('time_series', (table) => {
    table.bigIncrements('id').primary();
    table.string('station_id', 20).notNullable();
    table.string('sensor_type', 10).notNullable();
    table.timestamp('timestamp', { useTz: true }).notNullable();
    table.decimal('value', 10, 3);
    table.timestamp('fetched_at', { useTz: true }).defaultTo(knex.fn.now());
    table.unique(['station_id', 'sensor_type', 'timestamp']);
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists('time_series');
}
