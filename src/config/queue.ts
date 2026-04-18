import Bull from 'bull'

export const imageQueue = new Bull('image-processing', {
  redis: { host: '127.0.0.1', port: 6379 }
})

imageQueue.process(async (job) => {
  const { threadId, imageName, imageNames } = job.data
  const images = imageNames ?? (imageName ? [imageName] : [])
  console.log(`Processing ${images.length} image(s) for thread ${threadId}: ${images.join(', ')}`)
  return { threadId, imageName, imageNames: images, processed: true }
})

imageQueue.on('completed', (job) => {
  console.log(`Image queue job ${job.id} completed`)
})

imageQueue.on('failed', (job, err) => {
  console.error(`Image queue job ${job?.id} failed:`, err.message)
})
