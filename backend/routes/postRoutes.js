import express from 'express';
import mongoose from 'mongoose';
import Post from '../models/Post.js';

const router = express.Router();

// @desc    Get all posts
// @route   GET /api/posts
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
});

// @desc    Get a single post
// @route   GET /api/posts/:id
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid post ID format' });
    }

    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    res.json(post);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
});

// @desc    Create a new post
// @route   POST /api/posts
router.post('/', async (req, res) => {
  try {
    const { title, content, author, tags } = req.body;

    // Basic validation
    if (!title || !content || !author) {
      return res.status(400).json({ 
        message: 'Please provide all required fields: title, content, and author' 
      });
    }

    const newPost = new Post({
      title,
      content,
      author,
      tags: tags || [],
    });

    const savedPost = await newPost.save();
    res.status(201).json(savedPost);
  } catch (error) {
    res.status(400).json({ message: 'Failed to create post', error: error.message });
  }
});

// @desc    Update a post
// @route   PUT /api/posts/:id
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, author, tags } = req.body;

    // Validate MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid post ID format' });
    }

    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Update fields if provided
    if (title) post.title = title;
    if (content) post.content = content;
    if (author) post.author = author;
    if (tags) post.tags = tags;

    const updatedPost = await post.save();
    res.json(updatedPost);
  } catch (error) {
    res.status(400).json({ message: 'Failed to update post', error: error.message });
  }
});

// @desc    Delete a post
// @route   DELETE /api/posts/:id
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid post ID format' });
    }

    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    await post.deleteOne();
    res.json({ message: 'Post deleted successfully', id });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
});

export default router;
