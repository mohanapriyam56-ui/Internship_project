import { Router, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateToken, AuthRequest } from '../middlewares/auth.middleware';

const router = Router();
const prisma = new PrismaClient();

// List quizzes
router.get('/', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const quizzes = await prisma.quiz.findMany({
      include: { creator: true, _count: { select: { questions: true } } }
    });
    res.status(200).json(quizzes);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Create Quiz with Questions
router.post('/', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id as string;
    const { title, description, subject, questions } = req.body;

    const quiz = await prisma.quiz.create({
      data: {
        title,
        description,
        subject,
        creatorId: userId,
        questions: {
          create: questions.map((q: any) => ({
            text: q.text,
            options: q.options,
            correctAnswerIndex: q.correctAnswerIndex
          }))
        }
      },
      include: { questions: true }
    });

    res.status(201).json(quiz);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Get Single Quiz
router.get('/:quizId', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const { quizId } = req.params;
    const quiz = await prisma.quiz.findUnique({
      where: { id: quizId },
      include: { questions: true, creator: true }
    });

    if (!quiz) return res.status(404).json({ error: 'Quiz not found' });
    res.status(200).json(quiz);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Submit Quiz Answer & Track Score
router.post('/:quizId/submit', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.id as string;
    const { quizId } = req.params;
    const { answers } = req.body; // Array of submitted indices

    const quiz = await prisma.quiz.findUnique({
      where: { id: quizId },
      include: { questions: true }
    });

    if (!quiz) return res.status(404).json({ error: 'Quiz not found' });

    let score = 0;
    quiz.questions.forEach((q, idx) => {
      if (answers[idx] === q.correctAnswerIndex) {
        score += 1;
      }
    });

    const submission = await prisma.submission.create({
      data: {
        userId,
        quizId,
        score,
        totalQuestions: quiz.questions.length
      }
    });

    res.status(201).json(submission);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
