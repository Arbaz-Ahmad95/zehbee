const express = require('express');
const router = express.Router();
const {
  getAdminPosts,
  createPost,
  updatePost,
  deletePost
} = require('../controllers/admin/blogController');

// In a real app, you would add an admin auth middleware here:
const { protectAdmin } = require('../middlewares/authMiddleware');

router.use(protectAdmin);

router.route('/posts')
  .get(getAdminPosts)
  .post(createPost);

router.route('/posts/:id')
  .put(updatePost)
  .delete(deletePost);

module.exports = router;
