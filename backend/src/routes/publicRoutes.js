const express = require('express');
const router = express.Router();
const { getPublishedPosts, getPostBySlug } = require('../controllers/public/blogController');

router.get('/posts', getPublishedPosts);
router.get('/posts/:slug', getPostBySlug);

module.exports = router;
