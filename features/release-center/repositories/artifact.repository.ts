import { PrismaClient, Prisma, type ReleaseArtifact } from '@prisma/client';

const prisma = new PrismaClient();

export type CreateArtifactInput = Prisma.ReleaseArtifactUncheckedCreateInput;

export class ArtifactRepository {
  async create(data: CreateArtifactInput): Promise<ReleaseArtifact> {
    return prisma.releaseArtifact.create({ data });
  }
}

export const artifactRepository = new ArtifactRepository();
