import prisma from '../lib/prisma'

export const getFollowsService = async (currentUserId: number, targetUserId: number, type: 'followers' | 'following') => {
  if (type === 'followers') {
    const followers = await prisma.following.findMany({
      where: { following_id: targetUserId },
      include: {
        follower: {
          select: { id: true, username: true, full_name: true, photo_profile: true, bio: true }
        }
      }
    })

    const followingIds = await prisma.following.findMany({
      where: { follower_id: currentUserId },
      select: { following_id: true }
    })

    const followingSet = new Set(followingIds.map((item) => item.following_id))

    return followers.map((item) => ({
      id: item.follower.id,
      username: item.follower.username,
      name: item.follower.full_name,
      fullName: item.follower.full_name,
      bio: item.follower.bio,
      avatar: item.follower.photo_profile ? `http://localhost:3000/uploads/${item.follower.photo_profile}` : null,
      is_following: followingSet.has(item.follower.id)
    }))
  }

  const following = await prisma.following.findMany({
    where: { follower_id: targetUserId },
    include: {
      following: {
        select: { id: true, username: true, full_name: true, photo_profile: true, bio: true }
      }
    }
  })

  const followingIds = await prisma.following.findMany({
    where: { follower_id: currentUserId },
    select: { following_id: true }
  })

  const followingSet = new Set(followingIds.map((item) => item.following_id))

  return following.map((item) => ({
    id: item.following.id,
    username: item.following.username,
    name: item.following.full_name,
    fullName: item.following.full_name,
    bio: item.following.bio,
    avatar: item.following.photo_profile ? `http://localhost:3000/uploads/${item.following.photo_profile}` : null,
    is_following: followingSet.has(item.following.id)
  }))
}

export const followUserService = async (followerId: number, followingId: number) => {
  if (followerId === followingId) {
    throw new Error('You cannot follow yourself')
  }

  const existing = await prisma.following.findUnique({
    where: { follower_id_following_id: { follower_id: followerId, following_id: followingId } }
  })

  if (existing) throw new Error('Already following')

  await prisma.following.create({
    data: { follower_id: followerId, following_id: followingId }
  })

  return {
    user_id: followingId,
    is_following: true
  }
}

export const unfollowUserService = async (followerId: number, followingId: number) => {
  await prisma.following.delete({
    where: { follower_id_following_id: { follower_id: followerId, following_id: followingId } }
  })

  return {
    user_id: followingId,
    is_following: false
  }
}
