import { Router } from 'express'
import { authMiddleware } from '../middlewares/auth'
import { searchUsers } from '../controllers/search'

const router = Router()

router.get('/', authMiddleware, searchUsers)

export default router
