"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.redis = exports.redisCache = void 0;
const ioredis_1 = __importDefault(require("ioredis"));
const redisUrl = process.env.REDIS_URL;
const redisHost = process.env.REDIS_HOST || '127.0.0.1';
const redisPort = Number(process.env.REDIS_PORT || 6379);
const redis = redisUrl
    ? new ioredis_1.default(redisUrl)
    : new ioredis_1.default({
        host: redisHost,
        port: redisPort,
        lazyConnect: true,
        maxRetriesPerRequest: 1
    });
exports.redis = redis;
let isRedisReady = false;
const ensureRedisConnection = async () => {
    if (isRedisReady)
        return true;
    try {
        if (redis.status === 'wait') {
            await redis.connect();
        }
        await redis.ping();
        isRedisReady = true;
        return true;
    }
    catch {
        return false;
    }
};
exports.redisCache = {
    async get(key) {
        const ready = await ensureRedisConnection();
        if (!ready)
            return null;
        try {
            return await redis.get(key);
        }
        catch {
            return null;
        }
    },
    async set(key, value, ttlSeconds = 60) {
        const ready = await ensureRedisConnection();
        if (!ready)
            return;
        try {
            await redis.set(key, value, 'EX', ttlSeconds);
        }
        catch {
        }
    },
    async del(key) {
        const ready = await ensureRedisConnection();
        if (!ready)
            return;
        try {
            await redis.del(key);
        }
        catch {
        }
    }
};
//# sourceMappingURL=redis.js.map