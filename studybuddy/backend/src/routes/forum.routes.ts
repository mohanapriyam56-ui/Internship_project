import { Router, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateToken, AuthRequest } from '../middlewares/auth.middleware';

const router = Router();
const prisma = new PrismaClient();

// Get Forum Posts
router.get('/', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const posts = await prisma.post.findMany({
      include: { author: true, _count: { select: { comments: true } } },
      orderBy: { createdAt: 'desc' }
    });
    res.status(200).json(posts);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Create Post
router.post('/', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id as string;
    const { title, content, subject } = req.body;

    const post = await prisma.post.create({
      data: {
        title,
        content,
        subject,
        authorId: userId
      },
      include: { author: true }
    });

    res.status(201).json(post);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get Thread & Comments
router.get('/:postId', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const { postId } = req.params;
    const post = await prisma.post.findUnique({
      where: { id: postId },
      include: {
        author: true,
        comments: {
          include: { author: true },
          orderBy: { createdAt: 'asc' }
        }
      }
    });

    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.status(200).json(post);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Add Comment
router.post('/:postId/comments', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id as string;
    const { postId } = req.params;
    const { content } = req.body;

    const comment = await prisma.comment.create({
      data: {
        postId,
        authorId: userId,
        content
      },
      include: { author: true }
    });

    res.status(201).json(comment);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
