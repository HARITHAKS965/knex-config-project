// index.js
const repo = require('./repository');

async function run() {
  try {
    // Insert a new config row
    await repo.insert('site_name', 'My App', true);
    console.log('Inserted new config.');

    // Read all rows
    const allRows = await repo.readAll();
    console.log('All rows:', allRows);

    // Find by Id (example: Id = 1)
    const row = await repo.findById(1);
    console.log('Row with Id 1:', row);

    // Update IsActive for Id = 1
    await repo.setIsActive(1, false);
    const updatedRow = await repo.findById(1);
    console.log('Updated row (IsActive = false):', updatedRow);

  } catch (error) {
    console.error('Error:', error);
  } finally {
    process.exit();
  }
}

run();
