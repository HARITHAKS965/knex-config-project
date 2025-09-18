exports.seed = async function (knex) {
  // Deletes ALL existing entries
  await knex("Config").del();

  // Inserts sample rows
  await knex("Config").insert([
    { Key: "app_name", Value: "Knex Demo", IsActive: true },
    { Key: "max_users", Value: "100", IsActive: true },
    { Key: "maintenance_mode", Value: "off", IsActive: false }
  ]);
};
