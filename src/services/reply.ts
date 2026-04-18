import prisma from '../lib/prisma'

const mapUserAvatar = <T extends { photo_profile: string | null }>(user: T) => ({
    ...user,
    photo_profile: user.photo_profile ? `http://localhost:3000/uploads/${user.photo_profile}` : null
})

export const getRepliesService = async (threadId: number) => {
    const replies = await prisma.reply.findMany({
        where: { thread_id: threadId },
        orderBy: { created_at: 'asc' },
        include: { 
            user: { select: { id: true, username: true, full_name: true, photo_profile: true } }
        }
    });

    return replies.map((r) => ({
        id: r.id,
        content: r.content,
        image: r.image ? `http://localhost:3000/uploads/${r.image}` : null,
        user: mapUserAvatar(r.user),
        created_at: r.created_at,
    }))
}

export const createReplyService = async (userId: number, threadId: number, content: string, image: string | null) => {
    const reply = await prisma.reply.create({
        data: {
            content,
            image,
            thread_id: threadId,
            user_id: userId,
            created_by: userId,
        },
        include: {
            user: { select: { id: true, username: true, full_name: true, photo_profile: true } }
        }
    });

    return {
        id: reply.id,
        content: reply.content,
        image: reply.image ? `http://localhost:3000/uploads/${reply.image}` : null,
        user: mapUserAvatar(reply.user),
        created_at: reply.created_at,
    }
}
