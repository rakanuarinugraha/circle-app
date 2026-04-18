"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserThreads = exports.unfollowUser = exports.followUser = exports.getFollowing = exports.getFollowers = exports.updateProfile = exports.getProfile = void 0;
const profileService = __importStar(require("../services/profile"));
const redis_1 = require("../config/redis");
const cache_1 = require("../utils/cache");
const getProfile = async (req, res) => {
    try {
        const userId = req.query.user_id ? Number(req.query.user_id) : req.userId;
        const profile = await profileService.getProfileService(userId, req.userId);
        res.status(200).json({ status: 'success', data: profile });
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};
exports.getProfile = getProfile;
const updateProfile = async (req, res) => {
    try {
        const { fullName, username, bio } = req.body;
        const avatar = req.file ? req.file.filename : undefined;
        const profile = await profileService.updateProfileService(req.userId, {
            fullName, username, bio,
            avatar: avatar ?? undefined
        });
        await redis_1.redisCache.del?.((0, cache_1.buildMyThreadsCacheKey)(req.userId));
        res.status(200).json({ status: 'success', data: profile });
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};
exports.updateProfile = updateProfile;
const getFollowers = async (req, res) => {
    try {
        const userId = req.query.user_id ? Number(req.query.user_id) : req.userId;
        const followers = await profileService.getFollowersService(userId, req.userId);
        res.status(200).json({ status: 'success', data: { followers } });
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};
exports.getFollowers = getFollowers;
const getFollowing = async (req, res) => {
    try {
        const userId = req.query.user_id ? Number(req.query.user_id) : req.userId;
        const following = await profileService.getFollowingService(userId);
        res.status(200).json({ status: 'success', data: { following } });
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};
exports.getFollowing = getFollowing;
const followUser = async (req, res) => {
    try {
        const { followed_user_id } = req.body;
        const result = await profileService.followUserService(req.userId, followed_user_id);
        res.status(200).json({ status: 'success', data: result });
    }
    catch (err) {
        res.status(400).json({ message: err.message });
    }
};
exports.followUser = followUser;
const unfollowUser = async (req, res) => {
    try {
        const { followed_id } = req.body;
        const result = await profileService.unfollowUserService(req.userId, followed_id);
        res.status(200).json({ status: 'success', data: result });
    }
    catch (err) {
        res.status(400).json({ message: err.message });
    }
};
exports.unfollowUser = unfollowUser;
const getUserThreads = async (req, res) => {
    try {
        const userId = req.query.user_id ? Number(req.query.user_id) : req.userId;
        const cacheKey = (0, cache_1.buildMyThreadsCacheKey)(userId);
        const { data, source } = await (0, cache_1.getOrSetCache)(redis_1.redisCache, cacheKey, 60, () => profileService.getUserThreadsService(userId, req.userId));
        res.status(200).json({ status: 'success', data: { threads: data }, meta: { source } });
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};
exports.getUserThreads = getUserThreads;
//# sourceMappingURL=profile.js.map