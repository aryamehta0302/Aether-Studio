import { PrismaClient, Prisma, type AnalyticsReport } from '@prisma/client';

const prisma = new PrismaClient();

export type CreateReportInput = Prisma.AnalyticsReportUncheckedCreateInput;

export class ReportRepository {
  async create(data: CreateReportInput): Promise<AnalyticsReport> {
    return prisma.analyticsReport.create({ data });
  }
}

export const reportRepository = new ReportRepository();
