import type { Role } from './rbac';

export const workspaceRoutes = [
	'/overview',
	'/assistants',
	'/knowledge',
	'/prompt-studio',
	'/playground',
	'/evaluations',
	'/analytics',
	'/conversation-replay',
	'/review-queue',
	'/release-center',
	'/settings'
] as const;

export type WorkspaceRoute = (typeof workspaceRoutes)[number];

export function isWorkspaceRoute(pathname: string) {
	return workspaceRoutes.some((route) => pathname === route || pathname.startsWith(`${route}/`));
}

export function canAccessWorkspaceRoute(_pathname: string, _role: Role) {
	return true;
}