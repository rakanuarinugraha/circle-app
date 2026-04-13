import { Router, Response } from 'express'
import { register, login } from '../controllers/auth'
import { authMiddleware, AuthRequest } from '../middlewares/auth'
import prisma from '../lib/prisma'

const router = Router()

router.post('/register', register)
router.post('/login', login)

router.get('/me', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.userId },
            select: { id: true, username: true, email: true, full_name: true, photo_profile: true, bio: true }
        })
        res.status(200).json({ user })
    } catch (err: any) {
        res.status(500).json({ message: err.message })
    }
});

export default router