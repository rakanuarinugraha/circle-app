"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const like_1 = require("../controllers/like");
const auth_1 = require("../middlewares/auth");
const router = (0, express_1.Router)();
router.post('/', auth_1.authMiddleware, like_1.toggleLike);
exports.default = router;
//# sourceMappingURL=like.js.map