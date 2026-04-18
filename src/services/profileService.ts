import api from '../lib/api'

const authHeader = () => ({ Authorization: `Bearer ${localStorage.getItem('token')}` })

export const getProfile = async (userId?: number) => {
  const url = userId ? `/profile?user_id=${userId}` : '/profile'
  const res = await api.get(url, { headers: authHeader() })
  return res.data.data
}

export const updateProfile = async (data: { fullName?: string; username?: string; bio?: string; avatar?: File }) => {
  const formData = new FormData()
  if (data.fullName) formData.append('fullName', data.fullName)
  if (data.username) formData.append('username', data.username)
  if (data.bio) formData.append('bio', data.bio)
  if (data.avatar) formData.append('avatar', data.avatar)

  const res = await api.put('/profile', formData, {
    headers: { ...authHeader(), 'Content-Type': 'multipart/form-data' }
  })
  return res.data.data
}

export const getUserThreads = async (userId?: number) => {
  const url = userId ? `/profile/threads?user_id=${userId}` : '/profile/threads'
  const res = await api.get(url, { headers: authHeader() })
  return res.data.data.threads
}

export const getFollowers = async (userId?: number) => {
  const url = userId ? `/follows?type=followers&user_id=${userId}` : '/follows?type=followers'
  const res = await api.get(url, { headers: authHeader() })
  return res.data.data.followers ?? []
}

export const getFollowing = async (userId?: number) => {
  const url = userId ? `/follows?type=following&user_id=${userId}` : '/follows?type=following'
  const res = await api.get(url, { headers: authHeader() })
  return res.data.data.following ?? []
}

export const followUser = async (userId: number) => {
  const res = await api.post('/follows', { followed_user_id: userId }, { headers: authHeader() })
  return res.data
}

export const unfollowUser = async (userId: number) => {
  const res = await api.delete('/follows', {
    headers: authHeader(),
    data: { followed_id: userId }
  })
  return res.data
}
