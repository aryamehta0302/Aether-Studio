import { PrismaClient, Prisma, type AnalyticsDashboard } from '@prisma/client';

const prisma = new PrismaClient();

export type CreateDashboardInput = Prisma.AnalyticsDashboardUncheckedCreateInput;

export class DashboardRepository {
  async create(data: CreateDashboardInput): Promise<AnalyticsDashboard> {
    return prisma.analyticsDashboard.create({ data });
  }

  async findById(id: string) {
    return prisma.analyticsDashboard.findUnique({
      where: { id },
      include: {
        widgets: { orderBy: { orderIndex: 'asc' } }
      }
    });
  }

  async listAll(workspaceId: string) {
    return prisma.analyticsDashboard.findMany({
      where: { workspaceId, deletedAt: null },
      orderBy: { createdAt: 'desc' },
      include: {
        _count: { select: { widgets: true } }
      }
    });
  }
}

export const dashboardRepository = new DashboardRepository();
