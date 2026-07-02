export class MetricsCollector {
  incrementCounter(name: string, tags?: Record<string, string>) {
    // Ship metrics to Prometheus / Datadog
  }
  
  recordHistogram(name: string, value: number, tags?: Record<string, string>) {
    // Ship timings
  }
}

export const metricsCollector = new MetricsCollector();
