const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Get all published posts with author
const getAllPublishedPosts = async () => {
  return await prisma.post.findMany({
    where: { published: true },
    include: { author: true },
    orderBy: { createdAt: 'desc' },
  });
};

// Get a single post by ID
const getPostById = async (id) => {
  return await prisma.post.findUnique({
    where: { id: parseInt(id) },
    include: { author: true },
  });
};

// Create a new post
const createPost = async (title, content, authorId) => {
  // Check if author exists
  const author = await prisma.user.findUnique({ where: { id: authorId } });
  if (!author) {
    throw new Error('Author not found');
  }
  
  return await prisma.post.create({
    data: { title, content, authorId, published: false },
  });
};

// Publish a post
const publishPost = async (id) => {
  return await prisma.post.update({
    where: { id: parseInt(id) },
    data: { published: true },
  });
};

module.exports = {
  getAllPublishedPosts,
  getPostById,
  createPost,
  publishPost,
};
