import { Router } from 'express'
import { getThreads, getThreadById, createThread } from '../controllers/thread'
import { authMiddleware } from '../middlewares/auth'
import { upload } from '../config/multer'

const router = Router()

router.get('/', authMiddleware, getThreads)
router.get('/:id', authMiddleware, getThreadById)
router.post('/', authMiddleware, upload.array('images', 10), createThread)

export default router
