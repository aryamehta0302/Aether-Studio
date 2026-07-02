import { PrismaClient, Prisma, type ReviewAudit } from '@prisma/client';

const prisma = new PrismaClient();

export type CreateAuditInput = Prisma.ReviewAuditUncheckedCreateInput;

export class AuditRepository {
  async create(data: CreateAuditInput): Promise<ReviewAudit> {
    return prisma.reviewAudit.create({ data });
  }
}

export const auditRepository = new AuditRepository();
