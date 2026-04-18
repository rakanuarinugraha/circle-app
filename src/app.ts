import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import http from 'http'
import path from 'path'
import authRoutes from './routes/auth'
import threadRoutes from './routes/thread'
import replyRoutes from './routes/reply'
import likeRoutes from './routes/like'
import profileRoutes from './routes/profile'
import followsRoutes from './routes/follows'
import searchRoutes from './routes/search'
import { initWebSocket } from './config/websocket'
import { openApiDocument } from './docs/openapi'
import './config/queue'

dotenv.config()

export const createApp = () => {
  const app = express()

  app.use(cors({ origin: 'http://localhost:5173', credentials: true }))
  app.use(express.json())
  app.use('/uploads', express.static(path.join(__dirname, '../uploads')))

  app.get('/api-docs.json', (_req, res) => {
    res.json(openApiDocument)
  })

  app.get('/api-docs', (_req, res) => {
    res.type('html').send(`
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>Circle API Docs</title>
          <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist/swagger-ui.css" />
        </head>
        <body>
          <div id="swagger-ui"></div>
          <script src="https://unpkg.com/swagger-ui-dist/swagger-ui-bundle.js"></script>
          <script>
            window.onload = () => {
              window.SwaggerUIBundle({
                url: '/api-docs.json',
                dom_id: '#swagger-ui'
              });
            };
          </script>
        </body>
      </html>
    `)
  })

  app.use('/api/v1/auth', authRoutes)
  app.use('/api/v1/thread', threadRoutes)
  app.use('/api/v1/reply', replyRoutes)
  app.use('/api/v1/like', likeRoutes)
  app.use('/api/v1/profile', profileRoutes)
  app.use('/api/v1/follows', followsRoutes)
  app.use('/api/v1/search', searchRoutes)

  return app
}

export const createServer = () => {
  const app = createApp()
  const server = http.createServer(app)
  initWebSocket(server)

  return { app, server }
}

if (require.main === module) {
  const PORT = Number(process.env.PORT || 3000)
  const { server } = createServer()

  server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
  })
}
