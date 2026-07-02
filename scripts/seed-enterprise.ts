import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding fake enterprise for testing...');

  // Create a fake Profile if none exists (just a dummy for relational integrity if needed)
  const fakeProfileId = '00000000-0000-0000-0000-000000000000';
  let profile = await prisma.profile.findUnique({ where: { id: fakeProfileId } });

  if (!profile) {
    profile = await prisma.profile.create({
      data: {
        id: fakeProfileId,
        email: 'test@aether-studio.com',
        name: 'Test Administrator',
      }
    });
    console.log('✅ Created fake Profile');
  }

  // Create fake Workspace (Enterprise)
  const workspaceSlug = 'acme-corp-enterprise';
  let workspace = await prisma.workspace.findUnique({ where: { slug: workspaceSlug } });

  if (!workspace) {
    workspace = await prisma.workspace.create({
      data: {
        name: 'Acme Corp Enterprise',
        slug: workspaceSlug,
        memberships: {
          create: {
            profileId: profile.id,
            role: 'ADMIN'
          }
        }
      }
    });
    console.log('✅ Created fake Enterprise Workspace (Acme Corp Enterprise)');
  } else {
    console.log('⚠️ Fake Enterprise Workspace already exists.');
  }

  console.log(`\nWorkspace ID: ${workspace.id}`);
  console.log(`Workspace Slug: ${workspace.slug}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
