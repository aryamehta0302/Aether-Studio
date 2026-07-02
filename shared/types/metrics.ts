import type { ReactNode } from 'react';

export type MetricTone = 'default' | 'positive' | 'warning' | 'critical' | 'neutral';
export type MetricTrend = 'up' | 'down' | 'flat';

export interface MetricValue {
  label: string;
  value: string | number;
  description?: string;
  tone?: MetricTone;
  trend?: MetricTrend;
  trendValue?: string;
  icon?: ReactNode;
}
