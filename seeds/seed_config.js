// seeds/20250915xxxxxx_seed_config.js
exports.seed = async function (knex) {
  // Deletes ALL existing entries
  await knex('Config').del();

  // Inserts seed entries
  await knex('Config').insert([
    { Key: 'site_name', Value: 'My App', IsActive: true },
    { Key: 'version', Value: '1.0', IsActive: true }
  ]);
};
