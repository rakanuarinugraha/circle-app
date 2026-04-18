"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.imageQueue = void 0;
const bull_1 = __importDefault(require("bull"));
exports.imageQueue = new bull_1.default('image-processing', {
    redis: { host: '127.0.0.1', port: 6379 }
});
exports.imageQueue.process(async (job) => {
    const { threadId, imageName, imageNames } = job.data;
    const images = imageNames ?? (imageName ? [imageName] : []);
    console.log(`Processing ${images.length} image(s) for thread ${threadId}: ${images.join(', ')}`);
    return { threadId, imageName, imageNames: images, processed: true };
});
exports.imageQueue.on('completed', (job) => {
    console.log(`Image queue job ${job.id} completed`);
});
exports.imageQueue.on('failed', (job, err) => {
    console.error(`Image queue job ${job?.id} failed:`, err.message);
});
//# sourceMappingURL=queue.js.map