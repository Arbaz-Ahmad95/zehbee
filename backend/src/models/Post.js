const mongoose = require('mongoose');

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    content: { type: String, required: true },
    featuredImage: { type: String, default: '/favicon.png' },
    category: { type: String, default: 'General' },
    tags: { type: String },
    status: { type: String, enum: ['Draft', 'Published', 'In Review'], default: 'Draft' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Post', postSchema);
