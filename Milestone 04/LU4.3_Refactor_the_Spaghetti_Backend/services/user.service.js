const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Get all active users with their posts
const getAllUsers = async () => {
  return await prisma.user.findMany({
    where: { isActive: true },
    include: { posts: true },
  });
};

// Get a single user by ID
const getUserById = async (id) => {
  return await prisma.user.findUnique({
    where: { id: parseInt(id) },
    include: { posts: true },
  });
};

// Create a new user
const createUser = async (firstName, lastName, email) => {
  // Check if email already exists
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    throw new Error('Email already in use');
  }
  
  return await prisma.user.create({
    data: { firstName, lastName, email, isActive: true },
  });
};

// Soft delete a user
const deactivateUser = async (id) => {
  return await prisma.user.update({
    where: { id: parseInt(id) },
    data: { isActive: false },
  });
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  deactivateUser,
};
