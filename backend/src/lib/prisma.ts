import { PrismaClient } from '@prisma/client'
import { PrismaMariaDb } from '@prisma/adapter-mariadb'
import dotenv from 'dotenv'
import logger from './logger.js'

dotenv.config()

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

// Parse DATABASE_URL and create MariaDB adapter
const databaseUrl = process.env.DATABASE_URL
if (!databaseUrl) {
  logger.error('DATABASE_URL environment variable is not set')
  throw new Error('DATABASE_URL environment variable is not set')
}

// Parse the connection string: mysql://user:password@host:port/database
const url = new URL(databaseUrl.replace('mysql://', 'http://'))

logger.info('Initializing Prisma client with MariaDB adapter', {
  host: url.hostname,
  port: parseInt(url.port) || 3306,
  database: url.pathname.slice(1),
  provider: 'MariaDB/MySQL',
})

// Create MariaDB adapter (works with both MySQL and MariaDB)
const adapter = new PrismaMariaDb({
  host: url.hostname,
  port: parseInt(url.port) || 3306,
  user: url.username,
  password: decodeURIComponent(url.password),
  database: url.pathname.slice(1), // Remove leading '/'
})

// Custom Prisma logger that uses our logger (not used directly, but kept for reference)
const prismaLogger = {
  log: (message: string) => logger.debug(message, { source: 'prisma' }),
  warn: (message: string) => logger.warn(message, { source: 'prisma' }),
  error: (message: string) => logger.error(message, { source: 'prisma' }),
  info: (message: string) => logger.info(message, { source: 'prisma' }),
  debug: (message: string) => logger.debug(message, { source: 'prisma' }),
}

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
    log: [
      { emit: 'event', level: 'query' },
      { emit: 'event', level: 'error' },
      { emit: 'event', level: 'warn' },
      { emit: 'event', level: 'info' },
    ],
  })

// Log Prisma queries
if (!globalForPrisma.prisma) {
  prisma.$on('query' as never, (e: any) => {
    logger.debug('Prisma query executed', {
      query: e.query,
      params: e.params,
      duration: `${e.duration}ms`,
      target: e.target,
    })
  })

  prisma.$on('error' as never, (e: any) => {
    logger.error('Prisma error', { error: e })
  })

  prisma.$on('warn' as never, (e: any) => {
    logger.warn('Prisma warning', { warning: e })
  })

  prisma.$on('info' as never, (e: any) => {
    logger.info('Prisma info', { info: e })
  })
}

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma

logger.info('Prisma client initialized successfully', {
  host: url.hostname,
  port: parseInt(url.port) || 3306,
  database: url.pathname.slice(1),
})

