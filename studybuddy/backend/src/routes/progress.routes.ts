import { Router, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateToken, AuthRequest } from '../middlewares/auth.middleware';

const router = Router();
const prisma = new PrismaClient();

// Get Current Progress Statistics
router.get('/', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id as string;
    const progress = await prisma.progress.findFirst({
      where: { userId },
      orderBy: { createdAt: 'desc' }
    });

    if (!progress) {
      // Create a default tracker if one doesn't exist
      const defaultProgress = await prisma.progress.create({
        data: {
          userId,
          studyHours: 0,
          streak: 0,
          weeklyGoalHours: 5.0
        }
      });
      return res.status(200).json(defaultProgress);
    }

    res.status(200).json(progress);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Update Study Hours / Streak
router.post('/log-time', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id as string;
    const { hours } = req.body;

    const progress = await prisma.progress.findFirst({
      where: { userId },
      orderBy: { createdAt: 'desc' }
    });

    if (!progress) {
      return res.status(404).json({ error: 'Progress tracker not initialized' });
    }

    // Check streak updates
    const today = new Date();
    let updatedStreak = progress.streak;
    if (progress.lastStudyDate) {
      const diff = today.getTime() - new Date(progress.lastStudyDate).getTime();
      const diffDays = Math.ceil(diff / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        updatedStreak += 1;
      } else if (diffDays > 1) {
        updatedStreak = 1;
      }
    } else {
      updatedStreak = 1;
    }

    const updated = await prisma.progress.update({
      where: { id: progress.id },
      data: {
        studyHours: progress.studyHours + hours,
        streak: updatedStreak,
        lastStudyDate: today
      }
    });

    res.status(200).json(updated);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
