import { Response } from 'express'
import { AuthRequest } from '../middlewares/auth'
import * as followsService from '../services/follows'

export const getFollows = async (req: AuthRequest, res: Response) => {
  try {
    const type = req.query.type === 'following' ? 'following' : 'followers'
    const userId = req.query.user_id ? Number(req.query.user_id) : req.userId!
    const users = await followsService.getFollowsService(req.userId!, userId, type)

    res.status(200).json({
      status: 'success',
      data: {
        [type]: users
      }
    })
  } catch (err: any) {
    res.status(500).json({
      status: 'error',
      message: err.message || 'Failed to fetch follow data. Please try again later.'
    })
  }
}

export const followUser = async (req: AuthRequest, res: Response) => {
  try {
    const { followed_user_id } = req.body
    const result = await followsService.followUserService(req.userId!, Number(followed_user_id))

    res.status(200).json({
      status: 'success',
      message: 'You have successfully followed the user.',
      data: result
    })
  } catch (err: any) {
    res.status(400).json({
      status: 'error',
      message: err.message || 'Failed to follow the user. Please try again later.'
    })
  }
}

export const unfollowUser = async (req: AuthRequest, res: Response) => {
  try {
    const { followed_id } = req.body
    const result = await followsService.unfollowUserService(req.userId!, Number(followed_id))

    res.status(200).json({
      status: 'success',
      message: 'You have successfully unfollowed the user.',
      data: result
    })
  } catch (err: any) {
    res.status(400).json({
      status: 'error',
      message: err.message || 'Failed to unfollow the user. Please try again later.'
    })
  }
}
