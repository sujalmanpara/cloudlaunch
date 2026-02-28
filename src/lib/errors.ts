/**
 * Custom error classes and error handling for CloudLaunch.
 */

/** Base application error */
export class AppError extends Error {
  constructor(
    message: string,
    public code: string,
    public statusCode: number = 500,
    public details?: unknown
  ) {
    super(message);
    this.name = 'AppError';
  }
}

/** 400 - Bad Request */
export class ValidationError extends AppError {
  constructor(message = 'Validation failed', details?: unknown) {
    super(message, 'VALIDATION_ERROR', 400, details);
    this.name = 'ValidationError';
  }
}

/** 401 - Unauthorized */
export class AuthError extends AppError {
  constructor(message = 'Authentication required') {
    super(message, 'AUTH_ERROR', 401);
    this.name = 'AuthError';
  }
}

/** 403 - Forbidden */
export class ForbiddenError extends AppError {
  constructor(message = 'Access denied') {
    super(message, 'FORBIDDEN', 403);
    this.name = 'ForbiddenError';
  }
}

/** 404 - Not Found */
export class NotFoundError extends AppError {
  constructor(resource = 'Resource') {
    super(`${resource} not found`, 'NOT_FOUND', 404);
    this.name = 'NotFoundError';
  }
}

/** 429 - Rate Limited */
export class RateLimitError extends AppError {
  constructor(public retryAfter?: number) {
    super('Too many requests', 'RATE_LIMITED', 429);
    this.name = 'RateLimitError';
  }
}

/** 402 - Plan limit exceeded */
export class PlanLimitError extends AppError {
  constructor(resource: string, limit: number) {
    super(`Plan limit reached: max ${limit} ${resource}`, 'PLAN_LIMIT', 402);
    this.name = 'PlanLimitError';
  }
}

/** Global error handler for API responses */
export function handleApiError(error: unknown): AppError {
  if (error instanceof AppError) return error;

  if (error instanceof Response || (error && typeof error === 'object' && 'status' in error)) {
    const e = error as { status: number; statusText?: string };
    switch (e.status) {
      case 400: return new ValidationError();
      case 401: return new AuthError();
      case 403: return new ForbiddenError();
      case 404: return new NotFoundError();
      case 429: return new RateLimitError();
      default: return new AppError(e.statusText || 'Server error', 'SERVER_ERROR', e.status);
    }
  }

  if (error instanceof Error) {
    return new AppError(error.message, 'UNKNOWN_ERROR');
  }

  return new AppError('An unexpected error occurred', 'UNKNOWN_ERROR');
}

/** User-friendly error message */
export function getErrorMessage(error: unknown): string {
  if (error instanceof AppError) return error.message;
  if (error instanceof Error) return error.message;
  return 'Something went wrong. Please try again.';
}
