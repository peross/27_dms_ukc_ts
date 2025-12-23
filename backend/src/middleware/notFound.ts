import { Request, Response } from 'express'

// 404 handler middleware
export const notFound = (req: Request, res: Response) => {
  res.status(404).json({
    error: 'Not found',
    message: `Route ${req.originalUrl} not found`,
  })
}

