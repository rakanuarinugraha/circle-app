import prisma from "../lib/prisma";

export const getThreadsService = async (currentUserId: number) => {
    const threads = await prisma.thread.findMany({
        take: 25,
        orderBy: { created_at: "desc" },
        include: {
            author: {
                select: { id: true, username: true, full_name: true, photo_profile: true }
            },
            likes: true,
            _count: { select: { likes: true, replies: true } }
        }
    });

    return threads.map((t) => ({
        id: t.id,
        content: t.content,
        user: t.author,
        created_at: t.created_at,
        likes_count: t._count.likes,
        replies_count: t._count.replies,
        is_liked: t.likes.some((like) => like.user_id === currentUserId)
    }));
};