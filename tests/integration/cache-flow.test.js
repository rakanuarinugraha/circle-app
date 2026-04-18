const assert = require('node:assert/strict')

async function run() {
  const { getOrSetCache } = require('../../dist/utils/cache')

  const store = new Map()
  let fetchCount = 0

  const cache = {
    async get(key) {
      return store.get(key) ?? null
    },
    async set(key, value) {
      store.set(key, value)
    }
  }

  const fetcher = async () => {
    fetchCount += 1
    return [{ id: 1, content: 'my thread' }]
  }

  const first = await getOrSetCache(cache, 'cache:my-threads:1', 60, fetcher)
  const second = await getOrSetCache(cache, 'cache:my-threads:1', 60, fetcher)

  assert.equal(first.source, 'database')
  assert.equal(second.source, 'cache')
  assert.equal(fetchCount, 1)
  assert.deepEqual(second.data, [{ id: 1, content: 'my thread' }])

  console.log('Integration test passed')
}

run().catch((err) => {
  console.error('Integration test failed')
  console.error(err)
  process.exit(1)
})
