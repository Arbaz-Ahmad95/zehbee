const Post = require('../../models/Post');

// @desc    Get all published posts
// @route   GET /api/public/posts
// @access  Public
exports.getPublishedPosts = async (req, res) => {
  try {
    const posts = await Post.find({ status: 'Published' }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: posts });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Get single post by slug
// @route   GET /api/public/posts/:slug
// @access  Public
exports.getPostBySlug = async (req, res) => {
  try {
    const post = await Post.findOne({ slug: req.params.slug, status: 'Published' });
    if (!post) {
      return res.status(404).json({ success: false, error: 'Post not found' });
    }
    res.status(200).json({ success: true, data: post });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
