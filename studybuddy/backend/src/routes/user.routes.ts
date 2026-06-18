import { Router, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateToken, AuthRequest } from '../middlewares/auth.middleware';

const router = Router();
const prisma = new PrismaClient();

// Get User Profile
router.get('/profile', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    const profile = await prisma.user.findUnique({
      where: { id: userId },
      include: { subjects: true, progressRecords: true }
    });

    if (!profile) {
      return res.status(404).json({ error: 'User profile not found' });
    }

    res.status(200).json(profile);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Update Profile
router.patch('/profile', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id;
    const { name, bio, educationLevel, location, subjects } = req.body;

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        name,
        bio,
        educationLevel,
        location,
        subjects: subjects ? {
          set: [], // Disconnect previous
          connectOrCreate: subjects.map((subName: string) => ({
            where: { name: subName },
            create: { name: subName }
          }))
        } : undefined
      },
      include: { subjects: true }
    });

    res.status(200).json(updatedUser);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
