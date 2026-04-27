const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');

// GET /users — Get all active users
router.get('/', userController.getUsers);

// GET /users/:id — Get a single user by ID
router.get('/:id', userController.getUserById);

// POST /users — Create a new user
router.post('/', userController.createUser);

// DELETE /users/:id — Soft delete a user
router.delete('/:id', userController.deleteUser);

module.exports = router;
