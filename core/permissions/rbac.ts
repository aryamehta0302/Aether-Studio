export type Role = 'ADMIN' | 'AI_ENGINEER' | 'PROMPT_ENGINEER' | 'KNOWLEDGE_MANAGER' | 'REVIEWER' | 'VIEWER';

export type Permission =
	| 'workspace.view'
	| 'workspace.switch'
	| 'settings.manage'
	| 'security.view'
	| 'user.manage'
	| 'release.manage'
	| 'knowledge.manage'
	| 'prompt.manage'
	| 'review.manage'
	| 'evaluation.manage'
	| 'analytics.view';

export const rolePermissions: Record<Role, Permission[]> = {
	ADMIN: ['workspace.view', 'workspace.switch', 'settings.manage', 'security.view', 'user.manage', 'release.manage', 'knowledge.manage', 'prompt.manage', 'review.manage', 'evaluation.manage', 'analytics.view'],
	AI_ENGINEER: ['workspace.view', 'workspace.switch', 'release.manage', 'prompt.manage', 'evaluation.manage', 'analytics.view'],
	PROMPT_ENGINEER: ['workspace.view', 'workspace.switch', 'release.manage', 'prompt.manage', 'review.manage', 'evaluation.manage', 'analytics.view'],
	KNOWLEDGE_MANAGER: ['workspace.view', 'workspace.switch', 'knowledge.manage', 'analytics.view'],
	REVIEWER: ['workspace.view', 'workspace.switch', 'review.manage', 'evaluation.manage', 'analytics.view'],
	VIEWER: ['workspace.view', 'workspace.switch', 'analytics.view']
};

export function hasPermission(role: Role, permission: Permission) {
	return rolePermissions[role].includes(permission);
}

export function canManageSettings(role: Role) {
	return hasPermission(role, 'settings.manage');
}
