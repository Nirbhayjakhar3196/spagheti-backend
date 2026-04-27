const postService = require('../services/post.service');

// Get all published posts
const getPosts = async (req, res) => {
  try {
    const posts = await postService.getAllPublishedPosts();
    res.json(posts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Get a single post by ID
const getPostById = async (req, res) => {
  try {
    const post = await postService.getPostById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Create a new post
const createPost = async (req, res) => {
  try {
    const { title, content, authorId } = req.body;
    
    // Validation
    if (!title || !authorId) {
      return res.status(400).json({ error: 'title and authorId are required' });
    }
    
    const post = await postService.createPost(title, content, authorId);
    res.status(201).json(post);
  } catch (err) {
    console.error(err);
    if (err.message === 'Author not found') {
      return res.status(404).json({ error: 'Author not found' });
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

// Publish a post
const publishPost = async (req, res) => {
  try {
    const post = await postService.publishPost(req.params.id);
    res.json({ message: 'Post published', post });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

module.exports = {
  getPosts,
  getPostById,
  createPost,
  publishPost,
};
