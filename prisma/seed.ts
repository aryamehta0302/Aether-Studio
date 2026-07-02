import { PrismaClient, Role } from '@prisma/client';
import { createClient } from '@supabase/supabase-js';

// Load .env file natively just in case Prisma CLI isn't what invoked this
import fs from 'fs';
import path from 'path';
const envPath = path.resolve(process.cwd(), '.env');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  envContent.split('\n').forEach(line => {
    const match = line.match(/^([^=]+)=(.*)$/);
    if (match) {
      const key = match[1].trim();
      const value = match[2].trim();
      if (!process.env[key]) process.env[key] = value;
    }
  });
}

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting Development Seed...');

  // 1. Validate Environment
  if (process.env.NODE_ENV === 'production' || process.env.NEXT_PUBLIC_APP_URL?.includes('production')) {
    console.error('❌ SEED SCRIPT CANNOT BE RUN IN PRODUCTION ENVIRONMENT.');
    process.exit(1);
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseServiceKey || supabaseServiceKey === 'YOUR_SUPABASE_SERVICE_ROLE_KEY') {
    console.error('❌ Missing or invalid SUPABASE_SERVICE_ROLE_KEY in .env file.');
    console.error('   You must use the Service Role Key to bypass email confirmations.');
    process.exit(1);
  }

  // 2. Initialize Supabase Admin Client
  const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  });

  const devEmail = 'dev@acmecorp.com';
  const devPassword = 'AdminPassword@123';
  let authUserId: string;

  // 3. Upsert Auth User in Supabase (with email_confirm: true)
  console.log(`👤 Syncing Auth User: ${devEmail}`);
  const { data: existingUsers, error: listError } = await supabaseAdmin.auth.admin.listUsers();
  if (listError) throw listError;

  const existingUser = existingUsers.users.find((u) => u.email === devEmail);

  if (existingUser) {
    console.log('   User already exists in Supabase. Updating password and confirming email...');
    const { data: updatedUser, error: updateError } = await supabaseAdmin.auth.admin.updateUserById(existingUser.id, {
      password: devPassword,
      email_confirm: true
    });
    if (updateError) throw updateError;
    authUserId = updatedUser.user.id;
  } else {
    console.log('   Creating new user in Supabase with auto-confirmation...');
    const { data: newUser, error: createError } = await supabaseAdmin.auth.admin.createUser({
      email: devEmail,
      password: devPassword,
      email_confirm: true
    });
    if (createError) throw createError;
    authUserId = newUser.user.id;
  }

  // 4. Upsert Prisma Profile
  console.log('✅ Syncing Prisma Profile...');
  const profile = await prisma.profile.upsert({
    where: { id: authUserId },
    update: {
      email: devEmail,
      name: 'Development Administrator'
    },
    create: {
      id: authUserId,
      email: devEmail,
      name: 'Development Administrator'
    }
  });

  // 5. Upsert Prisma Workspace & Membership
  console.log('🏢 Syncing Prisma Workspace & Memberships...');
  const workspaceSlug = 'acme-corp-dev';
  
  const workspace = await prisma.workspace.upsert({
    where: { slug: workspaceSlug },
    update: {
      name: 'Acme Corp Development',
    },
    create: {
      name: 'Acme Corp Development',
      slug: workspaceSlug,
    }
  });

  await prisma.membership.upsert({
    where: {
      profileId_workspaceId: {
        profileId: profile.id,
        workspaceId: workspace.id
      }
    },
    update: {
      role: Role.ADMIN
    },
    create: {
      workspaceId: workspace.id,
      profileId: profile.id,
      role: Role.ADMIN
    }
  });

  // 6. Provide output
  console.log('\n🎉 Seeding Complete!');
  console.log('=========================================');
  console.log(`URL:       http://localhost:3000`);
  console.log(`Email:     ${devEmail}`);
  console.log(`Password:  ${devPassword}`);
  console.log('=========================================');
  console.log('You can now log in immediately without email confirmation!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:');
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
