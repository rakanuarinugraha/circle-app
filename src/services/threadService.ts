import api from '../lib/api'

const authHeader = () => ({ Authorization: `Bearer ${localStorage.getItem('token')}` });

export const getThreads = async () => {
  const res = await api.get('/thread', { headers: authHeader() });
  return res.data.data.threads
}

export const getThreadById = async (id: number) => {
  const res = await api.get(`/thread/${id}`, { headers: authHeader() });
  return res.data.data
}

export const createThread = async (content: string, images: File[] = []) => {
  const formData = new FormData()
  formData.append('content', content)
  images.forEach((image) => formData.append('images', image))
  const res = await api.post('/thread', formData, {
    headers: { ...authHeader(), 'Content-Type': 'multipart/form-data' }
  })
  return res.data.data.thread
}
