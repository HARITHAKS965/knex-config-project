exports.up = function (knex) {
  return knex.schema.createTable("Config", function (table) {
    table.increments("Id").primary();
    table.string("Key").notNullable();
    table.string("Value");
    table.boolean("IsActive").notNullable().defaultTo(true);
    table.dateTime("CreateAt").notNullable().defaultTo(knex.fn.now());
    table
      .dateTime("UpdateAt")
      .notNullable()
      .defaultTo(knex.fn.now());
  });
};

exports.down = function (knex) {
  return knex.schema.dropTableIfExists("Config");
};
