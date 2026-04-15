import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import http from 'http'
import path from 'path'
import authRoutes from './routes/auth'
import threadRoutes from './routes/thread'
import replyRoutes from './routes/reply'
import likeRoutes from './routes/like'
import { initWebSocket } from './config/websocket'
import './config/queue' 

dotenv.config()

const app = express()
const server = http.createServer(app) 
const PORT = process.env.PORT || 3000

app.use(cors({ origin: 'http://localhost:5173', credentials: true }))
app.use(express.json())
app.use('/uploads', express.static(path.join(__dirname, '../uploads'))) 

app.use('/api/v1/auth', authRoutes)
app.use('/api/v1/thread', threadRoutes)
app.use('/api/v1/reply', replyRoutes)
app.use('/api/v1/like', likeRoutes)

initWebSocket(server)

server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
})