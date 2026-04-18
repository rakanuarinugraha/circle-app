import { Response } from 'express'
import { AuthRequest } from '../middlewares/auth'
import * as profileService from '../services/profile'
import { redisCache } from '../config/redis'
import { buildMyThreadsCacheKey, getOrSetCache } from '../utils/cache'

export const getProfile = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.query.user_id ? Number(req.query.user_id) : req.userId!
    const profile = await profileService.getProfileService(userId, req.userId!)
    res.status(200).json({ status: 'success', data: profile })
  } catch (err: any) {
    res.status(500).json({ message: err.message })
  }
}

export const updateProfile = async (req: AuthRequest, res: Response) => {
  try {
    const { fullName, username, bio } = req.body
    const avatar = req.file ? req.file.filename : undefined

    const profile = await profileService.updateProfileService(req.userId!, {
      fullName, username, bio,
      avatar: avatar ?? undefined
    })
    await redisCache.del?.(buildMyThreadsCacheKey(req.userId!))
    res.status(200).json({ status: 'success', data: profile })
  } catch (err: any) {
    res.status(500).json({ message: err.message })
  }
}

export const getFollowers = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.query.user_id ? Number(req.query.user_id) : req.userId!
    const followers = await profileService.getFollowersService(userId, req.userId!)
    res.status(200).json({ status: 'success', data: { followers } })
  } catch (err: any) {
    res.status(500).json({ message: err.message })
  }
}

export const getFollowing = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.query.user_id ? Number(req.query.user_id) : req.userId!
    const following = await profileService.getFollowingService(userId)
    res.status(200).json({ status: 'success', data: { following } })
  } catch (err: any) {
    res.status(500).json({ message: err.message })
  }
}

export const followUser = async (req: AuthRequest, res: Response) => {
  try {
    const { followed_user_id } = req.body
    const result = await profileService.followUserService(req.userId!, followed_user_id)
    res.status(200).json({ status: 'success', data: result })
  } catch (err: any) {
    res.status(400).json({ message: err.message })
  }
}

export const unfollowUser = async (req: AuthRequest, res: Response) => {
  try {
    const { followed_id } = req.body
    const result = await profileService.unfollowUserService(req.userId!, followed_id)
    res.status(200).json({ status: 'success', data: result })
  } catch (err: any) {
    res.status(400).json({ message: err.message })
  }
}

export const getUserThreads = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.query.user_id ? Number(req.query.user_id) : req.userId!
    const cacheKey = buildMyThreadsCacheKey(userId)
    const { data, source } = await getOrSetCache(
      redisCache,
      cacheKey,
      60,
      () => profileService.getUserThreadsService(userId, req.userId!)
    )
    res.status(200).json({ status: 'success', data: { threads: data }, meta: { source } })
  } catch (err: any) {
    res.status(500).json({ message: err.message })
  }
}
