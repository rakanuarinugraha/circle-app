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
exports.createThread = exports.getThreadById = exports.getThreads = void 0;
const threadService = __importStar(require("../services/thread"));
const websocket_1 = require("../config/websocket");
const queue_1 = require("../config/queue");
const redis_1 = require("../config/redis");
const cache_1 = require("../utils/cache");
const getThreads = async (req, res) => {
    try {
        const threads = await threadService.getThreadsService(req.userId);
        res.status(200).json({ status: 'success', message: 'Get Data Thread Successfully', data: { threads } });
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};
exports.getThreads = getThreads;
const getThreadById = async (req, res) => {
    try {
        const threadId = Number(req.params.id);
        const thread = await threadService.getThreadByIdService(threadId, req.userId);
        res.status(200).json({ code: 200, status: 'success', message: 'Get Data Thread Successfully', data: thread });
    }
    catch (err) {
        res.status(404).json({ message: err.message });
    }
};
exports.getThreadById = getThreadById;
const createThread = async (req, res) => {
    try {
        const { content } = req.body;
        const images = req.files ?? [];
        if (!content && images.length === 0) {
            res.status(400).json({ code: 400, status: 'error', message: 'Content or image is required' });
            return;
        }
        const imageNames = images.map((image) => image.filename);
        const thread = await threadService.createThreadService(req.userId, content, imageNames);
        if (imageNames.length > 0)
            await queue_1.imageQueue.add({ threadId: thread.id, imageNames });
        await redis_1.redisCache.del?.((0, cache_1.buildMyThreadsCacheKey)(req.userId));
        (0, websocket_1.broadcastNewThread)(thread);
        res.status(201).json({ code: 200, status: 'success', message: 'Thread berhasil diposting.', data: { thread } });
    }
    catch (err) {
        res.status(500).json({ code: 500, status: 'error', message: err.message });
    }
};
exports.createThread = createThread;
//# sourceMappingURL=thread.js.map