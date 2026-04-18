"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const reply_1 = require("../controllers/reply");
const auth_1 = require("../middlewares/auth");
const multer_1 = require("../config/multer");
const router = (0, express_1.Router)();
router.get('/', auth_1.authMiddleware, reply_1.getReplies);
router.post('/', auth_1.authMiddleware, multer_1.upload.single('image'), reply_1.createReply);
exports.default = router;
//# sourceMappingURL=reply.js.map