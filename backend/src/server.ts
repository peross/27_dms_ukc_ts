import express, { Request, Response } from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import routes from './routes/index.js'
import { errorHandler, notFound, requestLogger, errorLogger } from './middleware/index.js'
import logger from './lib/logger.js'
import { prisma } from './lib/prisma.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

// Request logging middleware (should be early in the middleware stack)
app.use(requestLogger)

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Health check route
app.get('/health', (_req: Request, res: Response) => {
  logger.debug('Health check requested')
  res.json({ status: 'ok', message: 'Server is running' })
})

// API routes
app.use('/api', routes)

// 404 handler (must be after all routes)
app.use(notFound)

// Error logging middleware (before error handler)
app.use(errorLogger)

// Error handler (must be last)
app.use(errorHandler)

// Parse database URL for logging
const databaseUrl = process.env.DATABASE_URL
let dbInfo: any = null
if (databaseUrl) {
  try {
    const url = new URL(databaseUrl.replace('mysql://', 'http://'))
    dbInfo = {
      host: url.hostname,
      port: parseInt(url.port) || 3306,
      database: url.pathname.slice(1),
      provider: 'MariaDB/MySQL',
    }
  } catch (error) {
    logger.warn('Failed to parse DATABASE_URL', { error })
  }
}

// Start server
app.listen(PORT, async () => {
  // Test database connection
  let dbStatus = 'unknown'
  if (dbInfo) {
    try {
      await prisma.$connect()
      dbStatus = 'connected'
    } catch (error) {
      dbStatus = 'failed'
      logger.error('Database connection test failed', { error, ...dbInfo })
    }
  }

  logger.info('Server started', {
    port: PORT,
    environment: process.env.NODE_ENV || 'development',
    ...(dbInfo && {
      database: {
        ...dbInfo,
        status: dbStatus,
      },
    }),
  })
})

