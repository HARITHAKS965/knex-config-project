exports.up = function (knex) {
  return knex.schema.alterTable("Config", function (table) {
    table.string("Description").nullable();
  });
};

exports.down = function (knex) {
  return knex.schema.alterTable("Config", function (table) {
    table.dropColumn("Description");
  });
};
