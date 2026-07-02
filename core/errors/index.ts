export class DomainError extends Error {
  constructor(public code: string, message: string, public statusCode: number = 500) {
    super(message);
    this.name = 'DomainError';
  }
}

export class ValidationError extends DomainError {
  constructor(message: string) { super('VALIDATION_ERROR', message, 400); }
}

export class AuthenticationError extends DomainError {
  constructor(message: string = 'Not authenticated') { super('UNAUTHENTICATED', message, 401); }
}

export class AuthorizationError extends DomainError {
  constructor(message: string = 'Not authorized') { super('UNAUTHORIZED', message, 403); }
}

export class NotFoundError extends DomainError {
  constructor(message: string) { super('NOT_FOUND', message, 404); }
}

export class ConflictError extends DomainError {
  constructor(message: string) { super('CONFLICT', message, 409); }
}

export class RateLimitError extends DomainError {
  constructor(message: string = 'Too many requests') { super('RATE_LIMITED', message, 429); }
}

export class InfrastructureError extends DomainError {
  constructor(message: string) { super('INFRASTRUCTURE_ERROR', message, 503); }
}

export class ExternalProviderError extends DomainError {
  constructor(message: string) { super('EXTERNAL_PROVIDER_ERROR', message, 502); }
}

// Result Type for Server Actions
export type Result<T, E = string> = 
  | { success: true; data: T }
  | { success: false; error: E };
