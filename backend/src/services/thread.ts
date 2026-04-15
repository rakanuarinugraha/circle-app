import prisma from '../lib/prisma'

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
    image: t.image ? `http://localhost:3000/uploads/${t.image}` : null,
    user: t.author,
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
    image: thread.image ? `http://localhost:3000/uploads/${thread.image}` : null,
    user: thread.author,
    created_at: thread.created_at,
    likes_count: thread._count.likes,
    replies_count: thread._count.replies,
    is_liked: thread.likes.some((like) => like.user_id === currentUserId)
  }
}

export const createThreadService = async (userId: number, content: string, image: string | null) => {
  const thread = await prisma.thread.create({
    data: {
      content,
      image,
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
    image: thread.image ? `http://localhost:3000/uploads/${thread.image}` : null,
    user: thread.author,
    created_at: thread.created_at,
    likes_count: 0,
    replies_count: 0,
    is_liked: false
  }
}
