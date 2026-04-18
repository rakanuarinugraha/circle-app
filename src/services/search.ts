import prisma from '../lib/prisma'

export const searchUsersService = async (keyword: string, currentUserId: number) => {
  const trimmed = keyword.trim()

  if (!trimmed) return []

  const users = await prisma.user.findMany({
    where: {
      id: { not: currentUserId },
      OR: [
        { username: { contains: trimmed, mode: 'insensitive' } },
        { full_name: { contains: trimmed, mode: 'insensitive' } }
      ]
    },
    take: 20,
    include: {
      _count: {
        select: { followers: true }
      }
    },
    orderBy: { username: 'asc' }
  })

  const followingIds = await prisma.following.findMany({
    where: { follower_id: currentUserId },
    select: { following_id: true }
  })

  const followingSet = new Set(followingIds.map((item) => item.following_id))

  return users.map((user) => ({
    id: user.id,
    username: user.username,
    name: user.full_name,
    fullName: user.full_name,
    avatar: user.photo_profile ? `http://localhost:3000/uploads/${user.photo_profile}` : null,
    bio: user.bio,
    followers: user._count.followers,
    is_following: followingSet.has(user.id)
  }))
}
