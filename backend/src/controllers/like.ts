import { Response } from 'express'
import { AuthRequest } from '../middlewares/auth'
import * as likeService from '../services/like'

export const toggleLike = async (req: AuthRequest, res: Response) => {
    try {
        const threadId = Number(req.body.thread_id)
        const result = await likeService.likeThreadService(req.userId!, threadId)
        res.status(200).json({ code: 200, status: 'success', ...result });
    } catch (err: any) {
        res.status(500).json ({ message: err.message });
    }
}