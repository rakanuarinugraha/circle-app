"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getOrSetCache = exports.buildMyThreadsCacheKey = void 0;
const buildMyThreadsCacheKey = (userId) => `cache:my-threads:${userId}`;
exports.buildMyThreadsCacheKey = buildMyThreadsCacheKey;
const getOrSetCache = async (cache, key, ttlSeconds, fetcher) => {
    const cached = await cache.get(key);
    if (cached) {
        return {
            data: JSON.parse(cached),
            source: 'cache'
        };
    }
    const fresh = await fetcher();
    await cache.set(key, JSON.stringify(fresh), ttlSeconds);
    return {
        data: fresh,
        source: 'database'
    };
};
exports.getOrSetCache = getOrSetCache;
//# sourceMappingURL=cache.js.map