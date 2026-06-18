import { Router, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { PrismaClient, EducationLevel } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// User Registration
router.post('/register', async (req: any, res: Response) => {
  try {
    const { email, password, name, educationLevel, location, subjects } = req.body;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        name,
        educationLevel: educationLevel as EducationLevel,
        location,
        subjects: {
          connectOrCreate: subjects.map((subName: string) => ({
            where: { name: subName },
            create: { name: subName }
          }))
        }
      },
      include: { subjects: true }
    });

    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET || 'studybuddy_jwt_secret_token_12345');

    res.status(201).json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        educationLevel: user.educationLevel,
        location: user.location,
        subjects: user.subjects
      }
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// User Login
router.post('/login', async (req: any, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({
      where: { email },
      include: { subjects: true }
    });

    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET || 'studybuddy_jwt_secret_token_12345');

    res.status(200).json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        educationLevel: user.educationLevel,
        location: user.location,
        subjects: user.subjects
      }
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
