const knex = require('../knexfile'); // or your knex instance

// Get all users with total likes
const getUsersWithLikes = async (req, res) => {
  try {
    const result = await knex('users')
      .leftJoin('likes', 'users.id', 'likes.user_id')
      .groupBy('users.id', 'users.name', 'users.email')
      .select(
        'users.id',
        'users.name',
        'users.email',
        knex.raw('COUNT(likes.id) AS total_likes')
      );

    res.status(200).json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
};

module.exports = { getUsersWithLikes };
