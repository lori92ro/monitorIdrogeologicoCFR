import type { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable('readings', (table) => {
    table.bigIncrements('id').primary();
    table.string('station_id', 20).notNullable();
    table.string('sensor_type', 10).notNullable();
    table.decimal('value', 10, 3);
    table.string('color_code', 10);
    table.smallint('alert_level').defaultTo(0);
    table.timestamp('recorded_at', { useTz: true }).notNullable();
    table.timestamp('fetched_at', { useTz: true }).defaultTo(knex.fn.now());

    table.foreign(['station_id', 'sensor_type'])
      .references(['station_id', 'sensor_type'])
      .inTable('stations');

    table.index(
      ['station_id', 'sensor_type', 'recorded_at'],
      'idx_readings_station_time'
    );
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists('readings');
}
