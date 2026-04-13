import { Response } from 'express';
import { AuthRequest } from '../middlewares/auth';
import * as threadService from '../services/thread';

export const getThreads = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId!;
    const threads = await threadService.getThreadsService(userId);
    res.status(200).json({
      status: "success",
      message: "Get Data Thread Successfully",
      data: { threads }
    });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};