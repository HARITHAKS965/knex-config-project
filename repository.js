// Repository.js

// Load Knex and your knexfile.js config
const knexConfig = require('./knexfile').development;
const knex = require('knex')(knexConfig);

class ConfigRepository {
  // Insert a new config row
  async insert(key, value, isActive = true) {
    return await knex('Config').insert({
      Key: key,
      Value: value,
      IsActive: isActive,
    });
  }

  // Read all rows
  async readAll() {
    return await knex('Config').select('*');
  }

  // Find one row by Id
  async findById(id) {
    return await knex('Config').where({ Id: id }).first();
  }

  // Update IsActive true/false for a row
  async setIsActive(id, status) {
    return await knex('Config')
      .where({ Id: id })
      .update({
        IsActive: status,
        UpdateAt: knex.fn.now(), // update timestamp
      });
  }
}

// Export as a singleton
module.exports = new ConfigRepository();
