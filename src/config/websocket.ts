import { WebSocketServer, WebSocket } from 'ws'
import { Server } from 'http'

interface Client {
  userId: number
  ws: WebSocket
}

let clients: Client[] = []

export const initWebSocket = (server: Server) => {
  const wss = new WebSocketServer({ server })

  wss.on('connection', (ws, req) => {
    const userId = Number(new URL(req.url!, `http://localhost`).searchParams.get('userId'))
    
    if (userId) {
      clients.push({ userId, ws })
      console.log(`🔌 WebSocket connected: userId ${userId}`)
    }

    ws.on('close', () => {
      clients = clients.filter(c => c.ws !== ws)
      console.log(`❌ WebSocket disconnected: userId ${userId}`)
    })
  })

  return wss
}

export const broadcastNewThread = (thread: any) => {
  const message = JSON.stringify({ type: 'NEW_THREAD', data: thread })
  clients.forEach(({ ws }) => {
    if (ws.readyState === WebSocket.OPEN) ws.send(message)
  });
}

export const broadcastNewReply = (threadId: number, reply: any) => {
  const message = JSON.stringify({ type: 'NEW_REPLY', threadId, data: reply });
  clients.forEach(({ ws }) => {
    if (ws.readyState === WebSocket.OPEN) ws.send(message)
  });
}