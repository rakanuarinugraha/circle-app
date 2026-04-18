import prisma from '../lib/prisma'

const mapUserAvatar = <T extends { photo_profile: string | null }>(user: T) => ({
  ...user,
  photo_profile: user.photo_profile ? `http://localhost:3000/uploads/${user.photo_profile}` : null
})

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

const mapThreadImages = (imageField: string | null) => {
  const images = parseThreadImages(imageField)

  return {
    image: images[0] ?? null,
    images
  }
}

export const getThreadsService = async (currentUserId: number, limit: number = 50) => {
  const threads = await prisma.thread.findMany({
    take: limit,
    orderBy: { created_at: 'desc' },
    include: {
      author: {
        select: { id: true, username: true, full_name: true, photo_profile: true }
      },
      likes: true,
      _count: { select: { likes: true, replies: true } }
    }
  })

  return threads.map((t) => ({
    id: t.id,
    content: t.content,
    ...mapThreadImages(t.image),
    user: mapUserAvatar(t.author),
    created_at: t.created_at,
    likes_count: t._count.likes,
    replies_count: t._count.replies,
    is_liked: t.likes.some((like) => like.user_id === currentUserId)
  }))
}

export const getThreadByIdService = async (threadId: number, currentUserId: number) => {
  const thread = await prisma.thread.findUnique({
    where: { id: threadId },
    include: {
      author: { select: { id: true, username: true, full_name: true, photo_profile: true } },
      likes: true,
      _count: { select: { likes: true, replies: true } }
    }
  });

  if (!thread) throw new Error('Thread not found');

  return {
    id: thread.id,
    content: thread.content,
    ...mapThreadImages(thread.image),
    user: mapUserAvatar(thread.author),
    created_at: thread.created_at,
    likes_count: thread._count.likes,
    replies_count: thread._count.replies,
    is_liked: thread.likes.some((like) => like.user_id === currentUserId)
  }
}

export const createThreadService = async (userId: number, content: string, images: string[]) => {
  const thread = await prisma.thread.create({
    data: {
      content,
      image: images.length > 0 ? JSON.stringify(images) : null,
      created_by: userId,
    },
    include: {
      author: {
        select: { id: true, username: true, full_name: true, photo_profile: true }
      }
    }
  })

  return {
    id: thread.id,
    content: thread.content,
    ...mapThreadImages(thread.image),
    user: mapUserAvatar(thread.author),
    created_at: thread.created_at,
    likes_count: 0,
    replies_count: 0,
    is_liked: false
  }
}
