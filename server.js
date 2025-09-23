const express = require('express');
const app = express();

const knex = require('./db/knex');  // Adjust path if needed

// Test route - Add this to quickly verify server is working
app.get('/test', (req, res) => {
  res.send('Test route is working!');
});

// Your users/likes route
app.get('/api/users/likes', async (req, res) => {
  try {
    const usersWithLikes = await knex('users')
      .leftJoin('likes', 'users.id', 'likes.user_id')
      .groupBy('users.id', 'users.name')
      .select('users.id', 'users.name')
      .count('likes.id as total_likes');

    res.json(usersWithLikes);
  } catch (err) {
    console.error('Error fetching users with likes:', err);
    res.status(500).json({ error: 'Failed to fetch users with likes' });
  }
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
