import api from '../lib/api'

export const getThreads = async () => {
  const res = await api.get('/thread')
  return res.data.data.threads
}

export const createThread = async (content: string, image?: File) => {
  const formData = new FormData()
  formData.append('content', content)
  if (image) formData.append('image', image)

  const res = await api.post('/thread', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return res.data.data.thread
}