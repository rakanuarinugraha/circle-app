import api from '../lib/api'

const authHeader = () => ({ Authorization: `Bearer ${localStorage.getItem('token')}` })

export const searchUsers = async (keyword: string) => {
  const res = await api.get(`/search?keyword=${encodeURIComponent(keyword)}`, {
    headers: authHeader()
  })

  return res.data.data.users
}
