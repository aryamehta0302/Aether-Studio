import { PrismaClient, Prisma, type AnalyticsWidget } from '@prisma/client';

const prisma = new PrismaClient();

export type CreateWidgetInput = Prisma.AnalyticsWidgetUncheckedCreateInput;

export class WidgetRepository {
  async create(data: CreateWidgetInput): Promise<AnalyticsWidget> {
    return prisma.analyticsWidget.create({ data });
  }
}

export const widgetRepository = new WidgetRepository();
