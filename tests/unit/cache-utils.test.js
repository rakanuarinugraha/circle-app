const assert = require('node:assert/strict')

async function run() {
  const { buildMyThreadsCacheKey } = require('../../dist/utils/cache')
  const { openApiDocument } = require('../../dist/docs/openapi')

  assert.equal(buildMyThreadsCacheKey(7), 'cache:my-threads:7')
  assert.equal(openApiDocument.info.title, 'Circle API')
  assert.equal(openApiDocument.openapi, '3.0.3')

  console.log('Unit test passed')
}

run().catch((err) => {
  console.error('Unit test failed')
  console.error(err)
  process.exit(1)
})
