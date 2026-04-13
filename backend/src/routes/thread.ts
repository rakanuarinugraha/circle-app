import { Router } from 'express';
import { getThreads } from '../controllers/thread';
import { authMiddleware } from '../middlewares/auth';

const router = Router();
router.get('/', authMiddleware, getThreads);

export default router;