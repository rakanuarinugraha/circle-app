"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.likeThreadService = void 0;
const prisma_1 = __importDefault(require("../lib/prisma"));
const likeThreadService = async (userId, threadId) => {
    const existing = await prisma_1.default.like.findUnique({
        where: { user_id_thread_id: { user_id: userId, thread_id: threadId } }
    });
    if (existing) {
        await prisma_1.default.like.delete({
            where: { user_id_thread_id: { user_id: userId, thread_id: threadId } }
        });
        return { liked: false };
    }
    await prisma_1.default.like.create({
        data: { user_id: userId, thread_id: threadId, created_by: userId }
    });
    return { liked: true };
};
exports.likeThreadService = likeThreadService;
//# sourceMappingURL=like.js.map