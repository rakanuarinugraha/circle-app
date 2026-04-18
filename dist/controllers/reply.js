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
exports.createReply = exports.getReplies = void 0;
const replyService = __importStar(require("../services/reply"));
const queue_1 = require("../config/queue");
const websocket_1 = require("../config/websocket");
const getReplies = async (req, res) => {
    try {
        const threadId = Number(req.query.thread_id);
        const replies = await replyService.getRepliesService(threadId);
        res.status(200).json({ code: 200, status: 'success', message: 'Get Data Replies Successfully', data: { replies } });
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};
exports.getReplies = getReplies;
const createReply = async (req, res) => {
    try {
        const threadId = Number(req.query.thread_id);
        const { content } = req.body;
        const image = req.file;
        if (!content && !image) {
            res.status(400).json({ code: 400, status: 'error', message: 'Content or image is required' });
            return;
        }
        const imageName = image ? image.filename : null;
        const reply = await replyService.createReplyService(req.userId, threadId, content, imageName);
        if (imageName)
            await queue_1.imageQueue.add({ replyId: reply.id, imageName });
        (0, websocket_1.broadcastNewReply)(threadId, reply);
        res.status(201).json({ code: 200, status: 'success', message: 'Reply post successfully', data: { reply } });
    }
    catch (err) {
        res.status(500).json({ code: 500, status: 'error', message: err.message });
    }
};
exports.createReply = createReply;
//# sourceMappingURL=reply.js.map