# Logging Documentation

This project uses [Winston](https://github.com/winstonjs/winston) for structured, feature-rich logging.

## Features

- **Structured JSON logging** in production
- **Pretty-printed colored logs** in development
- **Request/response logging** middleware
- **Error logging** with stack traces
- **Database query logging** via Prisma
- **Service and controller logging** utilities
- **File logging** in production (optional)
- **Exception and rejection handling**

## Configuration

### Environment Variables

Add to your `.env` file:

```env
LOG_LEVEL=debug  # Options: error, warn, info, verbose, debug, silly
```

### Log Levels

- `error` - Error messages only
- `warn` - Warning messages and above
- `info` - General informational messages (default in production)
- `verbose` - Verbose informational messages
- `debug` - Debugging information (default in development)
- `silly` - Very detailed debugging information

## Usage

### Basic Logging

```typescript
import logger from './lib/logger.js'

// Info log
logger.info('User logged in', { userId: 123 })

// Debug log
logger.debug('Executing query', { query: 'SELECT * FROM users' })

// Warning log
logger.warn('User account is inactive', { userId: 123 })

// Error log
logger.error('Failed to process payment', { error, userId: 123 })
```

### In Services

```typescript
import logger from '../lib/logger.js'
import { logServiceCall, logServiceResult, logServiceError } from '../lib/logger-utils.js'

export class UserService {
  async getUserById(id: number) {
    logServiceCall('UserService', 'getUserById', { id })
    
    try {
      const user = await prisma.user.findUnique({ where: { id } })
      logServiceResult('UserService', 'getUserById', user)
      return user
    } catch (error) {
      logServiceError('UserService', 'getUserById', error as Error)
      throw error
    }
  }
}
```

### In Controllers

```typescript
import logger from '../lib/logger.js'
import { logControllerCall } from '../lib/logger-utils.js'

export class UserController {
  async getUser(req: Request, res: Response) {
    logControllerCall('UserController', 'getUser', req)
    
    try {
      const user = await userService.getUserById(parseInt(req.params.id))
      logger.debug('User retrieved successfully', { userId: user.id })
      res.json(user)
    } catch (error) {
      logger.error('Error retrieving user', { error })
      res.status(500).json({ error: 'Internal server error' })
    }
  }
}
```

## Automatic Logging

### Request Logging

All HTTP requests are automatically logged with:
- HTTP method
- URL path
- Query parameters
- Client IP
- User agent
- Response status code
- Response time

### Error Logging

All errors are automatically logged with:
- Error message
- Stack trace
- Request details (method, URL, IP)
- Error context

### Database Query Logging

All Prisma database queries are automatically logged with:
- SQL query
- Query parameters
- Execution duration
- Target model/table

### Exception Handling

Winston automatically catches and logs:
- Uncaught exceptions
- Unhandled promise rejections

## Log Output

### Development Mode

In development, logs are pretty-printed with colors:

```
09:45:23 [INFO]: Server started
    port: 3000
    environment: "development"
    database: {
      "host": "localhost",
      "port": 3306,
      "database": "dms_ukc_ts",
      "provider": "MariaDB/MySQL",
      "status": "connected"
    }
```

### Production Mode

In production, logs are output as JSON to console and files:

**Console (JSON):**
```json
{"level":"info","message":"Server started","timestamp":"2024-12-23T09:45:23.456Z","port":3000,"environment":"production","database":{"host":"localhost","port":3306,"database":"dms_ukc_ts","status":"connected"}}
```

**Files:**
- `logs/error.log` - Error level logs only
- `logs/combined.log` - All logs

## Best Practices

1. **Use appropriate log levels**
   - `debug` for development details
   - `info` for important events
   - `warn` for potential issues
   - `error` for actual errors

2. **Include context**
   ```typescript
   // Good
   logger.info('User logged in', { userId: 123, action: 'login' })
   
   // Bad
   logger.info('User logged in')
   ```

3. **Log errors with full context**
   ```typescript
   logger.error('Payment processing failed', {
     error: error.message,
     stack: error.stack,
     userId: 123,
     operation: 'processPayment',
     amount: 100.00
   })
   ```

4. **Use structured logging**
   - Always pass metadata as the second parameter
   - Include relevant context
   - Use descriptive message strings

5. **Don't log sensitive information**
   - Never log passwords, tokens, or API keys
   - Be careful with user data (GDPR compliance)

## File Logging

In production, logs are automatically written to:
- `logs/error.log` - Only error level logs
- `logs/combined.log` - All log levels

Make sure the `logs/` directory exists:
```bash
mkdir -p logs
```

## Custom Transports

You can add custom Winston transports for:
- Cloud logging services (Datadog, CloudWatch, etc.)
- Database logging
- Remote logging services
- Custom file formats

Example:
```typescript
import winston from 'winston'

logger.add(new winston.transports.File({
  filename: 'logs/custom.log',
  format: winston.format.json()
}))
```

## Performance

Winston is highly configurable and performant. It supports:
- Multiple transports simultaneously
- Custom formatting
- Log rotation
- Streaming
- Querying logs

## Migration from Pino

If you were using Pino, Winston's API is slightly different:
- Pino: `logger.info({ key: value }, 'message')`
- Winston: `logger.info('message', { key: value })`

The message comes first, then the metadata object.
