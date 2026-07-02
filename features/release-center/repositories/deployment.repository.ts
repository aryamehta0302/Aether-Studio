import { PrismaClient, Prisma, type ReleaseDeployment } from '@prisma/client';

const prisma = new PrismaClient();

export type CreateDeploymentInput = Prisma.ReleaseDeploymentUncheckedCreateInput;

export class DeploymentRepository {
  async create(data: CreateDeploymentInput): Promise<ReleaseDeployment> {
    return prisma.releaseDeployment.create({ data });
  }

  async findById(id: string) {
    return prisma.releaseDeployment.findUnique({
      where: { id },
      include: {
        environment: true,
        approvals: true,
        version: true
      }
    });
  }
}

export const deploymentRepository = new DeploymentRepository();
