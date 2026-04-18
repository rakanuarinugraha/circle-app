"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const thread_1 = require("../controllers/thread");
const auth_1 = require("../middlewares/auth");
const multer_1 = require("../config/multer");
const router = (0, express_1.Router)();
router.get('/', auth_1.authMiddleware, thread_1.getThreads);
router.get('/:id', auth_1.authMiddleware, thread_1.getThreadById);
router.post('/', auth_1.authMiddleware, multer_1.upload.array('images', 10), thread_1.createThread);
exports.default = router;
//# sourceMappingURL=thread.js.map