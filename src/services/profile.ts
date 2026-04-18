import prisma from '../lib/prisma'

const parseThreadImages = (imageField: string | null) => {
  if (!imageField) return []

  try {
    const parsed = JSON.parse(imageField)
    if (Array.isArray(parsed)) {
      return parsed.map((imageName) => `http://localhost:3000/uploads/${imageName}`)
    }
  } catch {
    return [`http://localhost:3000/uploads/${imageField}`]
  }

  return []
}

export const getProfileService = async (userId: number, currentUserId?: number) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      _count: {
        select: { followers: true, following: true }
      }
    }
  })

  if (!user) throw new Error('User not found')

  const isFollowing = currentUserId && currentUserId !== userId
    ? await prisma.following.findUnique({
        where: {
          follower_id_following_id: {
            follower_id: currentUserId,
            following_id: userId
          }
        }
      })
    : null

  return {
    id: user.id,
    username: user.username,
    name: user.full_name,
    fullName: user.full_name,
    bio: user.bio,
    avatar: user.photo_profile ? `http://localhost:3000/uploads/${user.photo_profile}` : null,
    cover_photo: null,
    follower_count: user._count.followers,
    following_count: user._count.following,
    is_following: Boolean(isFollowing)
  }
}

export const updateProfileService = async (userId: number, data: { fullName?: string; username?: string; bio?: string; avatar?: string | null }) => {
  const user = await prisma.user.update({
    where: { id: userId },
    data: {
      full_name: data.fullName,
      username: data.username,
      bio: data.bio,
      photo_profile: data.avatar,
    }
  })

  return {
    id: user.id,
    username: user.username,
    name: user.full_name,
    fullName: user.full_name,
    bio: user.bio,
    avatar: user.photo_profile ? `http://localhost:3000/uploads/${user.photo_profile}` : null,
    cover_photo: null,
  }
}

export const getFollowersService = async (userId: number, currentUserId: number) => {
  const followers = await prisma.following.findMany({
    where: { following_id: userId },
    include: {
      follower: {
        select: { id: true, username: true, full_name: true, photo_profile: true }
      }
    }
  })

  const followingIds = await prisma.following.findMany({
    where: { follower_id: currentUserId },
    select: { following_id: true }
  })
  const followingSet = new Set(followingIds.map(f => f.following_id))

  return followers.map(f => ({
    id: f.follower.id,
    username: f.follower.username,
    fullName: f.follower.full_name,
    avatar: f.follower.photo_profile ? `http://localhost:3000/uploads/${f.follower.photo_profile}` : null,
    is_following: followingSet.has(f.follower.id)
  }))
}

export const getFollowingService = async (userId: number) => {
  const following = await prisma.following.findMany({
    where: { follower_id: userId },
    include: {
      following: {
        select: { id: true, username: true, full_name: true, photo_profile: true }
      }
    }
  })

  return following.map(f => ({
    id: f.following.id,
    username: f.following.username,
    fullName: f.following.full_name,
    avatar: f.following.photo_profile ? `http://localhost:3000/uploads/${f.following.photo_profile}` : null,
  }))
}

export const followUserService = async (followerId: number, followingId: number) => {
  const existing = await prisma.following.findUnique({
    where: { follower_id_following_id: { follower_id: followerId, following_id: followingId } }
  })
  if (existing) throw new Error('Already following')

  await prisma.following.create({
    data: { follower_id: followerId, following_id: followingId }
  })
  return { is_following: true }
}

export const unfollowUserService = async (followerId: number, followingId: number) => {
  await prisma.following.delete({
    where: { follower_id_following_id: { follower_id: followerId, following_id: followingId } }
  })
  return { is_following: false }
}

export const getUserThreadsService = async (userId: number, currentUserId: number) => {
  const threads = await prisma.thread.findMany({
    where: { created_by: userId },
    orderBy: { created_at: 'desc' },
    include: {
      author: { select: { id: true, username: true, full_name: true, photo_profile: true } },
      likes: true,
      _count: { select: { likes: true, replies: true } }
    }
  })

  return threads.map(t => ({
    id: t.id,
    content: t.content,
    image: parseThreadImages(t.image)[0] ?? null,
    images: parseThreadImages(t.image),
    user: t.author,
    created_at: t.created_at,
    likes_count: t._count.likes,
    replies_count: t._count.replies,
    is_liked: t.likes.some(l => l.user_id === currentUserId)
  }))
}
