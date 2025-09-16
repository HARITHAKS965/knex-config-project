exports.up = function (knex) {
  return knex.schema.createTable('Config', function (table) {
    table.increments('Id').primary();
    table.string('Key', 255).notNullable().unique();
    table.text('Value').nullable();
    table.boolean('IsActive').notNullable().defaultTo(true);
    table.timestamp('CreateAt').defaultTo(knex.fn.now()).notNullable();
    table.timestamp('UpdateAt')
      .defaultTo(knex.raw('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP'))
      .notNullable();
  });
};

exports.down = function (knex) {
  return knex.schema.dropTableIfExists('Config');
};
