// Example service - replace with your actual services
// Services contain business logic and interact with the database via Prisma

import { prisma } from '../lib/prisma.js'
import logger from '../lib/logger.js'

export class ExampleService {
  async getExample() {
    logger.debug('ExampleService.getExample called')
    // Business logic here
    return { message: 'Example service' }
  }

  async getExampleFromDb() {
    logger.debug('ExampleService.getExampleFromDb called')
    try {
      // Example database interaction
      // const users = await prisma.user.findMany()
      // logger.info({ userCount: users.length }, 'Users fetched from database')
      // return users
      return { message: 'Example from database' }
    } catch (error) {
      logger.error('Error in getExampleFromDb', { error })
      throw error
    }
  }
}

export const exampleService = new ExampleService()

