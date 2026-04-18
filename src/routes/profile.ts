import { Router } from 'express'
import { getProfile, updateProfile, getFollowers, getFollowing, followUser, unfollowUser, getUserThreads } from '../controllers/profile'
import { authMiddleware } from '../middlewares/auth'
import { upload } from '../config/multer'

const router = Router()

router.get('/', authMiddleware, getProfile)
router.put('/', authMiddleware, upload.single('avatar'), updateProfile)
router.get('/threads', authMiddleware, getUserThreads)
router.get('/followers', authMiddleware, getFollowers)
router.get('/following', authMiddleware, getFollowing)
router.post('/follow', authMiddleware, followUser)
router.delete('/follow', authMiddleware, unfollowUser)

export default router