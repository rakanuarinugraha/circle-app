"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.unfollowUserService = exports.followUserService = exports.getFollowsService = void 0;
const prisma_1 = __importDefault(require("../lib/prisma"));
const getFollowsService = async (currentUserId, targetUserId, type) => {
    if (type === 'followers') {
        const followers = await prisma_1.default.following.findMany({
            where: { following_id: targetUserId },
            include: {
                follower: {
                    select: { id: true, username: true, full_name: true, photo_profile: true, bio: true }
                }
            }
        });
        const followingIds = await prisma_1.default.following.findMany({
            where: { follower_id: currentUserId },
            select: { following_id: true }
        });
        const followingSet = new Set(followingIds.map((item) => item.following_id));
        return followers.map((item) => ({
            id: item.follower.id,
            username: item.follower.username,
            name: item.follower.full_name,
            fullName: item.follower.full_name,
            bio: item.follower.bio,
            avatar: item.follower.photo_profile ? `http://localhost:3000/uploads/${item.follower.photo_profile}` : null,
            is_following: followingSet.has(item.follower.id)
        }));
    }
    const following = await prisma_1.default.following.findMany({
        where: { follower_id: targetUserId },
        include: {
            following: {
                select: { id: true, username: true, full_name: true, photo_profile: true, bio: true }
            }
        }
    });
    const followingIds = await prisma_1.default.following.findMany({
        where: { follower_id: currentUserId },
        select: { following_id: true }
    });
    const followingSet = new Set(followingIds.map((item) => item.following_id));
    return following.map((item) => ({
        id: item.following.id,
        username: item.following.username,
        name: item.following.full_name,
        fullName: item.following.full_name,
        bio: item.following.bio,
        avatar: item.following.photo_profile ? `http://localhost:3000/uploads/${item.following.photo_profile}` : null,
        is_following: followingSet.has(item.following.id)
    }));
};
exports.getFollowsService = getFollowsService;
const followUserService = async (followerId, followingId) => {
    if (followerId === followingId) {
        throw new Error('You cannot follow yourself');
    }
    const existing = await prisma_1.default.following.findUnique({
        where: { follower_id_following_id: { follower_id: followerId, following_id: followingId } }
    });
    if (existing)
        throw new Error('Already following');
    await prisma_1.default.following.create({
        data: { follower_id: followerId, following_id: followingId }
    });
    return {
        user_id: followingId,
        is_following: true
    };
};
exports.followUserService = followUserService;
const unfollowUserService = async (followerId, followingId) => {
    await prisma_1.default.following.delete({
        where: { follower_id_following_id: { follower_id: followerId, following_id: followingId } }
    });
    return {
        user_id: followingId,
        is_following: false
    };
};
exports.unfollowUserService = unfollowUserService;
//# sourceMappingURL=follows.js.map