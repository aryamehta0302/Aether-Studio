import type { Role } from '@/core/permissions/rbac';

export type AuthenticatedUser = {
	id: string;
	email: string;
	role: Role;
	workspaceId: string;
};

export function assertAuthContext(user: AuthenticatedUser | null): asserts user is AuthenticatedUser {
	if (!user) {
		throw new Error('Authentication is not configured in Milestone 1.');
	}
}
