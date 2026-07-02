import { PrismaClient, Prisma, type ReleaseAudit } from '@prisma/client';

const prisma = new PrismaClient();

export type CreateAuditInput = Prisma.ReleaseAuditUncheckedCreateInput;

export class AuditRepository {
  async create(data: CreateAuditInput): Promise<ReleaseAudit> {
    return prisma.releaseAudit.create({ data });
  }
}

export const auditRepository = new AuditRepository();
