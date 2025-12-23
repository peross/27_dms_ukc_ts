import logger from './logger.js'

/**
 * Utility functions for common logging patterns
 */

export const logServiceCall = (serviceName: string, methodName: string, params?: any) => {
  logger.debug(`Service call: ${serviceName}.${methodName}`, {
    service: serviceName,
    method: methodName,
    params,
  })
}

export const logServiceResult = (serviceName: string, methodName: string, result: any) => {
  logger.debug(`Service result: ${serviceName}.${methodName}`, {
    service: serviceName,
    method: methodName,
    resultCount: Array.isArray(result) ? result.length : undefined,
  })
}

export const logServiceError = (serviceName: string, methodName: string, error: Error) => {
  logger.error(`Service error: ${serviceName}.${methodName}`, {
    service: serviceName,
    method: methodName,
    error: error.message,
    stack: error.stack,
  })
}

export const logDatabaseOperation = (operation: string, model: string, details?: any) => {
  logger.debug(`Database operation: ${operation} on ${model}`, {
    operation,
    model,
    ...details,
  })
}

export const logControllerCall = (controllerName: string, methodName: string, req: any) => {
  logger.debug(`Controller call: ${controllerName}.${methodName}`, {
    controller: controllerName,
    method: methodName,
    httpMethod: req.method,
    path: req.path,
    ip: req.ip,
  })
}

