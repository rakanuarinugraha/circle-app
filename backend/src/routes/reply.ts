import { Router } from 'express'
import { getReplies, createReply } from '../controllers/reply'
import { authMiddleware } from '../middlewares/auth'
import { upload } from '../config/multer'

const router = Router ();

router.get('/', authMiddleware, getReplies)
router.post('/', authMiddleware, upload.single('image'), createReply)

export default router;