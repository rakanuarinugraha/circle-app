import { Response } from 'express'
import { AuthRequest } from '../middlewares/auth'
import { searchUsersService } from '../services/search'

export const searchUsers = async (req: AuthRequest, res: Response) => {
  try {
    const keyword = String(req.query.keyword ?? req.query.q ?? '')
    const users = await searchUsersService(keyword, req.userId!)

    res.status(200).json({
      status: 'success',
      data: { users }
    })
  } catch (err: any) {
    res.status(500).json({
      status: 'error',
      message: err.message || 'Failed to fetch user data. Please try again later.'
    })
  }
}
