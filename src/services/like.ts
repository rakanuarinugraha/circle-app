import prisma from "../lib/prisma";

export const likeThreadService = async (userId: number, threadId: number) => {
    const existing = await prisma.like.findUnique({
        where: { user_id_thread_id: { user_id: userId, thread_id: threadId } }
    });

    if (existing) {
        await prisma.like.delete({
            where: { user_id_thread_id: { user_id: userId, thread_id: threadId } }
        });
        return { liked: false };
    }

    await prisma.like.create({
        data: { user_id: userId, thread_id: threadId, created_by: userId }
    });
    return { liked: true };
}