import api from '../lib/api'

export const register = async (fullName: string, email: string, password: string) => {
  const res = await api.post('/auth/register', { fullName, email, password })
  return res.data
}

export const login = async (emailOrUsername: string, password: string) => {
  const res = await api.post('/auth/login', { emailOrUsername, password })
  return res.data
}