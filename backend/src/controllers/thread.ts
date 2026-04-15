import { Response } from 'express'
import { AuthRequest } from '../middlewares/auth'
import * as threadService from '../services/thread'
import { broadcastNewThread } from '../config/websocket'
import { imageQueue } from '../config/queue'

export const getThreads = async (req: AuthRequest, res: Response) => {
  try {
    const threads = await threadService.getThreadsService(req.userId!)
    res.status(200).json({ status: 'success', message: 'Get Data Thread Successfully', data: { threads } })
  } catch (err: any) {
    res.status(500).json({ message: err.message })
  }
}

export const getThreadById = async (req: AuthRequest, res: Response) => {
  try {
    const threadId = Number(req.params.id)
    const thread = await threadService.getThreadByIdService(threadId, req.userId!)
    res.status(200).json({ code: 200, status: 'success', message: 'Get Data Thread Successfully', data: thread })
  } catch (err: any) {
    res.status(404).json({ message: err.message })
  }
}

export const createThread = async (req: AuthRequest, res: Response) => {
  try {
    const { content } = req.body
    const image = req.file
    if (!content && !image) {
      res.status(400).json({ code: 400, status: 'error', message: 'Content or image is required' })
      return
    }
    const imageName = image ? image.filename : null
    const thread = await threadService.createThreadService(req.userId!, content, imageName)
    if (imageName) await imageQueue.add({ threadId: thread.id, imageName })
    broadcastNewThread(thread)
    res.status(201).json({ code: 200, status: 'success', message: 'Thread berhasil diposting.', data: { thread } })
  } catch (err: any) {
    res.status(500).json({ code: 500, status: 'error', message: err.message })
  }
}