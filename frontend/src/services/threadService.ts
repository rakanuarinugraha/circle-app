import api from '../lib/api'

export const getThreads = async () => {
  const res = await api.get('/thread', {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`
    }
  })
  return res.data.data.threads
}