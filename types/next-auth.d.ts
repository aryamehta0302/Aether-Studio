import type { DefaultSession } from 'next-auth';

import type { Role } from '@/core/permissions/rbac';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      role?: Role;
      workspaceName?: string;
    } & DefaultSession['user'];
  }

  interface User {
    role?: Role;
    workspaceName?: string;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    role?: Role;
    workspaceName?: string;
  }
}
