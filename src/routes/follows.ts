import { Router } from 'express'
import { authMiddleware } from '../middlewares/auth'
import { followUser, getFollows, unfollowUser } from '../controllers/follows'

const router = Router()

router.get('/', authMiddleware, getFollows)
router.post('/', authMiddleware, followUser)
router.delete('/', authMiddleware, unfollowUser)

export default router
