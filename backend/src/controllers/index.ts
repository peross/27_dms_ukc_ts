import { Request, Response } from 'express'
import { exampleService } from '../services/index.js'
import logger from '../lib/logger.js'

// Example controller - replace with your actual controllers
// Controllers handle HTTP requests/responses and call services
export class ExampleController {
  async getExample(req: Request, res: Response) {
    try {
      logger.debug('Controller method called', { method: 'getExample' })
      const result = await exampleService.getExample()
      logger.debug('Service result received', { result })
      res.json(result)
    } catch (error) {
      logger.error('Error in getExample controller', { error })
      res.status(500).json({ error: 'Internal server error' })
    }
  }

  async getExampleFromDb(req: Request, res: Response) {
    try {
      logger.debug('Controller method called', { method: 'getExampleFromDb' })
      const result = await exampleService.getExampleFromDb()
      logger.debug('Service result received', { result })
      res.json(result)
    } catch (error) {
      logger.error('Error in getExampleFromDb controller', { error })
      res.status(500).json({ error: 'Internal server error' })
    }
  }
}

export const exampleController = new ExampleController()

