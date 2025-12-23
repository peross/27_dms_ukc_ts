import { Request, Response, NextFunction } from 'express'
import { errorHandler } from './errorHandler.js'
import { notFound } from './notFound.js'
import { requestLogger, errorLogger } from './logger.js'

// Example middleware - add your custom middleware here
export const exampleMiddleware = (req: Request, res: Response, next: NextFunction) => {
  // Add your middleware logic here
  next()
}

// Export common middleware
export { errorHandler, notFound, requestLogger, errorLogger }

