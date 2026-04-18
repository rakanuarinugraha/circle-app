"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middlewares/auth");
const follows_1 = require("../controllers/follows");
const router = (0, express_1.Router)();
router.get('/', auth_1.authMiddleware, follows_1.getFollows);
router.post('/', auth_1.authMiddleware, follows_1.followUser);
router.delete('/', auth_1.authMiddleware, follows_1.unfollowUser);
exports.default = router;
//# sourceMappingURL=follows.js.map