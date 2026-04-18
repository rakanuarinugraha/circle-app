const assert = require('node:assert/strict')

async function run() {
  const { createServer } = require('../../dist/app')
  const { imageQueue } = require('../../dist/config/queue')
  const { redis } = require('../../dist/config/redis')
  const { server } = createServer()

  await new Promise((resolve) => server.listen(0, resolve))
  const { port } = server.address()

  try {
    const docsResponse = await fetch(`http://127.0.0.1:${port}/api-docs.json`)
    const docsData = await docsResponse.json()
    assert.equal(docsResponse.status, 200)
    assert.equal(docsData.info.title, 'Circle API')

    const protectedResponse = await fetch(`http://127.0.0.1:${port}/api/v1/profile`)
    const protectedData = await protectedResponse.json()
    assert.equal(protectedResponse.status, 401)
    assert.equal(protectedData.message, 'Unauthorized')

    console.log('Functional test passed')
  } finally {
    await new Promise((resolve, reject) => server.close((err) => err ? reject(err) : resolve()))
    await imageQueue.close()
    redis.disconnect()
  }
}

run().catch((err) => {
  console.error('Functional test failed')
  console.error(err)
  process.exit(1)
})
