const express = require('express');
const router = express.Router();
const postController = require('../controllers/post.controller');

// GET /posts — Get all published posts
router.get('/', postController.getPosts);

// GET /posts/:id — Get a single post
router.get('/:id', postController.getPostById);

// POST /posts — Create a new post
router.post('/', postController.createPost);

// PATCH /posts/:id/publish — Publish a post
router.patch('/:id/publish', postController.publishPost);

module.exports = router;
