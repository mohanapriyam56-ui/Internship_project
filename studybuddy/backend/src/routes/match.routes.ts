import { Router, Response } from 'express';
import { PrismaClient, MatchStatus } from '@prisma/client';
import { authenticateToken, AuthRequest } from '../middlewares/auth.middleware';

const router = Router();
const prisma = new PrismaClient();

// Subject Matching Algorithm Router: Suggest Peers
router.get('/suggestions', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    const currentUser = await prisma.user.findUnique({
      where: { id: userId },
      include: { subjects: true }
    });

    if (!currentUser) return res.status(404).json({ error: 'User not found' });

    const subjectNames = currentUser.subjects.map(s => s.name);

    // Matching Strategy: Users having overlapping subjects, same education level, or nearby location
    const matchedUsers = await prisma.user.findMany({
      where: {
        id: { not: userId },
        educationLevel: currentUser.educationLevel,
        subjects: {
          some: {
            name: { in: subjectNames }
          }
        }
      },
      include: { subjects: true },
      take: 10
    });

    res.status(200).json(matchedUsers);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Request study match
router.post('/request', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const requesterId = req.user?.id as string;
    const { receiverId, subject } = req.body;

    const match = await prisma.match.create({
      data: {
        requesterId,
        receiverId,
        subject,
        status: MatchStatus.PENDING
      }
    });

    res.status(201).json(match);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Update match request status (Accept/Reject)
router.patch('/:matchId', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const { status } = req.body; // ACCEPTED, REJECTED
    const { matchId } = req.params;

    const updatedMatch = await prisma.match.update({
      where: { id: matchId },
      data: { status: status as MatchStatus }
    });

    res.status(200).json(updatedMatch);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Retrieve User's Matches
router.get('/my-matches', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    const matches = await prisma.match.findMany({
      where: {
        OR: [
          { requesterId: userId },
          { receiverId: userId }
        ]
      },
      include: {
        requester: true,
        receiver: true
      }
    });
    res.status(200).json(matches);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
