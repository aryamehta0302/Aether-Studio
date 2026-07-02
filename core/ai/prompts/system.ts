export type SystemPromptProfile = {
	feature: string;
	intent: string;
};

export function buildSystemPrompt(profile: SystemPromptProfile) {
	return `Feature: ${profile.feature}\nIntent: ${profile.intent}`;
}
