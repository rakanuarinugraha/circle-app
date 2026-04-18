"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createReplyService = exports.getRepliesService = void 0;
const prisma_1 = __importDefault(require("../lib/prisma"));
const mapUserAvatar = (user) => ({
    ...user,
    photo_profile: user.photo_profile ? `http://localhost:3000/uploads/${user.photo_profile}` : null
});
const getRepliesService = async (threadId) => {
    const replies = await prisma_1.default.reply.findMany({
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
    }));
};
exports.getRepliesService = getRepliesService;
const createReplyService = async (userId, threadId, content, image) => {
    const reply = await prisma_1.default.reply.create({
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
    };
};
exports.createReplyService = createReplyService;
//# sourceMappingURL=reply.js.map