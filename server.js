const express = require('express');
const bodyParser = require('body-parser');
const repo = require('./repository'); // your Repository.js file

const app = express();  // ✅ app must be declared BEFORE using it
const PORT = 3000;

app.use(bodyParser.json());

// Default route
app.get('/', (req, res) => {
  res.send('Server is running! Visit /configs to see data.');
});

// Example GET all configs
app.get('/configs', async (req, res) => {
  try {
    const configs = await repo.readAll();
    res.json(configs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start server
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
