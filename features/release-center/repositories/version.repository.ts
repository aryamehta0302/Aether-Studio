import { PrismaClient, Prisma, type ReleaseVersion } from '@prisma/client';

const prisma = new PrismaClient();

export type CreateVersionInput = Prisma.ReleaseVersionUncheckedCreateInput;

export class VersionRepository {
  async create(data: CreateVersionInput): Promise<ReleaseVersion> {
    return prisma.releaseVersion.create({ data });
  }
}

export const versionRepository = new VersionRepository();
