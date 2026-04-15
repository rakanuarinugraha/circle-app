import Bull from 'bull'

export const imageQueue = new Bull('image-processing', {
  redis: { host: '127.0.0.1', port: 6379 }
})

imageQueue.process(async (job) => {
  const { threadId, imageName } = job.data
  console.log(`🔄 Processing image for thread ${threadId}: ${imageName}`)
  return { threadId, imageName, processed: true }
})

imageQueue.on('completed', (job) => {
  console.log(`✅ Image queue job ${job.id} completed`)
})

imageQueue.on('failed', (job, err) => {
  console.error(`❌ Image queue job ${job.id} failed:`, err.message)
})