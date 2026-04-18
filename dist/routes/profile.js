"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const profile_1 = require("../controllers/profile");
const auth_1 = require("../middlewares/auth");
const multer_1 = require("../config/multer");
const router = (0, express_1.Router)();
router.get('/', auth_1.authMiddleware, profile_1.getProfile);
router.put('/', auth_1.authMiddleware, multer_1.upload.single('avatar'), profile_1.updateProfile);
router.get('/threads', auth_1.authMiddleware, profile_1.getUserThreads);
router.get('/followers', auth_1.authMiddleware, profile_1.getFollowers);
router.get('/following', auth_1.authMiddleware, profile_1.getFollowing);
router.post('/follow', auth_1.authMiddleware, profile_1.followUser);
router.delete('/follow', auth_1.authMiddleware, profile_1.unfollowUser);
exports.default = router;
//# sourceMappingURL=profile.js.map