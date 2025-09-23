const express = require('express');
const router = express.Router();
const { getUsersWithLikes } = require('./configcontroller');

router.get('/users-with-likes', getUsersWithLikes);

module.exports = router;
