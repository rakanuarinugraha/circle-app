import jwt from 'jsonwebtoken'

const SECRET = process.env.JWT_SECRET!

export const generateToken = (userId: number): string => {
  return jwt.sign({ userId }, SECRET, { expiresIn: '7d' })
}

export const verifyToken = (token: string) => {
  return jwt.verify(token, SECRET)
}