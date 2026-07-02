export interface WidgetRegistration {
  type: string;
  name: string;
  description: string;
  supportedDataSources: string[];
  defaultConfiguration: Record<string, any>;
}

export class WidgetRegistry {
  private widgets = new Map<string, WidgetRegistration>();

  register(widget: WidgetRegistration) {
    this.widgets.set(widget.type, widget);
  }

  get(type: string): WidgetRegistration | undefined {
    return this.widgets.get(type);
  }

  list(): WidgetRegistration[] {
    return Array.from(this.widgets.values());
  }
}

export const widgetRegistry = new WidgetRegistry();

// Register defaults
widgetRegistry.register({
  type: 'METRIC_CARD',
  name: 'Metric Card',
  description: 'Displays a single top-level KPI metric.',
  supportedDataSources: ['*'],
  defaultConfiguration: {}
});

widgetRegistry.register({
  type: 'LINE_CHART',
  name: 'Line Chart',
  description: 'Time-series mapping of metrics.',
  supportedDataSources: ['*'],
  defaultConfiguration: {}
});
