import { Request, Response, NextFunction } from 'express'
import logger from '../lib/logger.js'

// Request logging middleware
export const requestLogger = (req: Request, res: Response, next: NextFunction) => {
  const start = Date.now()

  // Log request
  logger.info('Incoming request', {
    method: req.method,
    url: req.originalUrl,
    path: req.path,
    query: req.query,
    ip: req.ip,
    userAgent: req.get('user-agent'),
  })

  // Log response when finished
  res.on('finish', () => {
    const duration = Date.now() - start
    const logData = {
      method: req.method,
      url: req.originalUrl,
      statusCode: res.statusCode,
      duration: `${duration}ms`,
      ip: req.ip,
    }

    if (res.statusCode >= 400) {
      logger.warn('Request completed with error', logData)
    } else {
      logger.info('Request completed', logData)
    }
  })

  next()
}

// Error logging middleware
export const errorLogger = (err: Error, req: Request, res: Response, next: NextFunction) => {
  logger.error('Request error', {
    error: err.message,
    stack: err.stack,
    method: req.method,
    url: req.originalUrl,
    path: req.path,
    ip: req.ip,
  })

  next(err)
}
