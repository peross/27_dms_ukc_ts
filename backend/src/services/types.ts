// Shared types for services
// Export common types and interfaces used across services

export interface ServiceResponse<T> {
  data?: T
  error?: string
  message?: string
}

