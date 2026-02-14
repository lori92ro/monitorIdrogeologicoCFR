import type { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  // Enable PostGIS
  await knex.raw('CREATE EXTENSION IF NOT EXISTS postgis');

  await knex.schema.createTable('stations', (table) => {
    table.increments('id').primary();
    table.string('station_id', 20).notNullable();
    table.string('sensor_type', 10).notNullable();
    table.string('name', 200).notNullable();
    table.string('provincia', 5);
    table.string('comune', 100);
    table.string('sigla_zona', 10);
    table.string('fiume', 200);
    table.specificType('location', 'GEOMETRY(Point, 4326)');
    table.boolean('is_active').defaultTo(true);
    table.timestamps(true, true);
    table.unique(['station_id', 'sensor_type']);
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists('stations');
}
