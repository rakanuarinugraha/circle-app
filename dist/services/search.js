"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchUsersService = void 0;
const prisma_1 = __importDefault(require("../lib/prisma"));
const searchUsersService = async (keyword, currentUserId) => {
    const trimmed = keyword.trim();
    if (!trimmed)
        return [];
    const users = await prisma_1.default.user.findMany({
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
    });
    const followingIds = await prisma_1.default.following.findMany({
        where: { follower_id: currentUserId },
        select: { following_id: true }
    });
    const followingSet = new Set(followingIds.map((item) => item.following_id));
    return users.map((user) => ({
        id: user.id,
        username: user.username,
        name: user.full_name,
        fullName: user.full_name,
        avatar: user.photo_profile ? `http://localhost:3000/uploads/${user.photo_profile}` : null,
        bio: user.bio,
        followers: user._count.followers,
        is_following: followingSet.has(user.id)
    }));
};
exports.searchUsersService = searchUsersService;
//# sourceMappingURL=search.js.map