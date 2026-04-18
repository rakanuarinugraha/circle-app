export interface CacheAdapter {
  get: (key: string) => Promise<string | null>
  set: (key: string, value: string, ttlSeconds?: number) => Promise<void>
  del?: (key: string) => Promise<void>
}

export const buildMyThreadsCacheKey = (userId: number) => `cache:my-threads:${userId}`

export const getOrSetCache = async <T>(
  cache: CacheAdapter,
  key: string,
  ttlSeconds: number,
  fetcher: () => Promise<T>
) => {
  const cached = await cache.get(key)

  if (cached) {
    return {
      data: JSON.parse(cached) as T,
      source: 'cache' as const
    }
  }

  const fresh = await fetcher()
  await cache.set(key, JSON.stringify(fresh), ttlSeconds)

  return {
    data: fresh,
    source: 'database' as const
  }
}
