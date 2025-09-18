const express = require("express");
const app = express();

// Middleware to parse JSON
app.use(express.json());

// ✅ Import config routes
const configRoutes = require("./routes/configroutes");

// ✅ Use config routes
app.use("/configs", configRoutes);

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
