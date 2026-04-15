import { Response } from 'express'
import { AuthRequest } from '../middlewares/auth'
import * as replyService from '../services/reply'
import { imageQueue } from '../config/queue'
import { broadcastNewReply } from '../config/websocket'

export const getReplies = async (req: AuthRequest, res: Response) => {
    try {
        const threadId = Number(req.query.thread_id)
        const replies = await replyService.getRepliesService(threadId)
        res.status(200).json({ code: 200, status: 'success', message: 'Get Data Replies Successfully', data: { replies } });
    } catch (err: any) {
        res.status(500).json({ message: err.message });
    }
}

export const createReply = async (req: AuthRequest, res: Response) => {
    try {
        const threadId = Number(req.query.thread_id)
        const { content } = req.body
        const image = req.file

        if (!content && !image) {
            res.status(400).json({ code: 400, status: 'error', message: 'Content or image is required' });
            return;
        }

        const imageName = image ? image.filename : null
        const reply = await replyService.createReplyService(req.userId!, threadId, content, imageName)

        if (imageName) await imageQueue.add({ replyId: reply.id, imageName });
        broadcastNewReply(threadId, reply);

        res.status(201).json({ code: 200, status: 'success', message: 'Reply post successfully', data: { reply } });
    } catch (err: any) {
        res.status(500).json({ code: 500, status: 'error', message: err.message });
    }
}