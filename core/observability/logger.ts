type LogLevel = 'debug' | 'info' | 'warn' | 'error';

interface LogContext {
  traceId?: string;
  userId?: string;
  workspaceId?: string;
  [key: string]: any;
}

export class Logger {
  private baseContext: LogContext = {};

  constructor(context?: LogContext) {
    if (context) this.baseContext = context;
  }

  private log(level: LogLevel, message: string, context?: LogContext) {
    const payload = {
      timestamp: new Date().toISOString(),
      level,
      message,
      ...this.baseContext,
      ...context,
    };
    
    // In production, this would pipe to Pino / Datadog / OpenTelemetry
    console[level](JSON.stringify(payload));
  }

  debug(message: string, context?: LogContext) { this.log('debug', message, context); }
  info(message: string, context?: LogContext) { this.log('info', message, context); }
  warn(message: string, context?: LogContext) { this.log('warn', message, context); }
  error(message: string, context?: LogContext) { this.log('error', message, context); }
}

export const logger = new Logger();
