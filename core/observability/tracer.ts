import { v4 as uuidv4 } from 'uuid';
import { logger } from './logger';

export class Tracer {
  static startSpan(name: string, context?: any) {
    const spanId = uuidv4();
    logger.debug(`[SPAN START] ${name}`, { spanId, ...context });
    
    return {
      spanId,
      end: () => logger.debug(`[SPAN END] ${name}`, { spanId, ...context }),
      recordError: (error: Error) => logger.error(`[SPAN ERROR] ${name}`, { spanId, error: error.message })
    };
  }
}
