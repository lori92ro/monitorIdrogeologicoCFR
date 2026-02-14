import type { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable('alert_zones', (table) => {
    table.increments('id').primary();
    table.string('zone_code', 10).unique().notNullable();
    table.string('zone_name', 200);
    table.specificType('geometry', 'GEOMETRY(MultiPolygon, 4326)');
    table.jsonb('properties');
    table.timestamp('updated_at', { useTz: true }).defaultTo(knex.fn.now());
  });

  await knex.schema.createTable('monitored_rivers', (table) => {
    table.increments('id').primary();
    table.string('river_name', 200);
    table.string('segment_id', 50).unique();
    table.specificType('geometry', 'GEOMETRY(MultiLineString, 4326)');
    table.jsonb('properties');
    table.timestamp('updated_at', { useTz: true }).defaultTo(knex.fn.now());
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTableIfExists('monitored_rivers');
  await knex.schema.dropTableIfExists('alert_zones');
}
