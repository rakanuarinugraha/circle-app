import { Router } from 'express'
import { toggleLike } from '../controllers/like'
import { authMiddleware } from '../middlewares/auth'

const router = Router();

router.post('/', authMiddleware, toggleLike)

export default router;