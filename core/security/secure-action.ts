import { Result, DomainError } from '../errors';
import { logger } from '../observability/logger';
import { Tracer } from '../observability/tracer';

export async function secureAction<T>(name: string, fn: () => Promise<T>): Promise<Result<T, string>> {
  const span = Tracer.startSpan(`Action: ${name}`);
  try {
    const data = await fn();
    span.end();
    return { success: true, data };
  } catch (error: any) {
    span.recordError(error);
    logger.error(`Action failed: ${name}`, { error: error.message });
    
    if (error instanceof DomainError) {
      return { success: false, error: error.message };
    }
    
    return { success: false, error: 'An unexpected error occurred.' };
  }
}
