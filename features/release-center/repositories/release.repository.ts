import { PrismaClient, Prisma, type Release } from '@prisma/client';

const prisma = new PrismaClient();

export type CreateReleaseInput = Prisma.ReleaseUncheckedCreateInput;

export class ReleaseRepository {
  async create(data: CreateReleaseInput): Promise<Release> {
    return prisma.release.create({ data });
  }

  async findById(id: string) {
    return prisma.release.findUnique({
      where: { id },
      include: {
        createdBy: true,
        artifacts: true,
        versions: {
          include: {
            deployments: {
              include: { environment: true }
            }
          }
        }
      }
    });
  }

  async list(workspaceId: string) {
    return prisma.release.findMany({
      where: { workspaceId },
      orderBy: { createdAt: 'desc' },
      include: { 
        createdBy: true,
        versions: true,
        artifacts: true
      }
    });
  }
}

export const releaseRepository = new ReleaseRepository();
