import { Router, Response } from 'express';
import { PrismaClient, RoomRole } from '@prisma/client';
import { authenticateToken, AuthRequest } from '../middlewares/auth.middleware';

const router = Router();
const prisma = new PrismaClient();

// Create Study Room
router.post('/', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id as string;
    const { name, description, isPrivate } = req.body;

    const room = await prisma.room.create({
      data: {
        name,
        description,
        isPrivate,
        members: {
          create: {
            userId,
            role: RoomRole.HOST
          }
        }
      },
      include: { members: { include: { user: true } } }
    });

    res.status(201).json(room);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Join Study Room
router.post('/:roomId/join', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id as string;
    const { roomId } = req.params;

    const existingMember = await prisma.roomMember.findUnique({
      where: { roomId_userId: { roomId, userId } }
    });

    if (existingMember) {
      return res.status(200).json({ message: 'Already a member' });
    }

    const roomMember = await prisma.roomMember.create({
      data: { roomId, userId, role: RoomRole.MEMBER }
    });

    res.status(201).json(roomMember);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// List Study Rooms
router.get('/', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const rooms = await prisma.room.findMany({
      where: { isPrivate: false },
      include: { _count: { select: { members: true } } }
    });
    res.status(200).json(rooms);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
