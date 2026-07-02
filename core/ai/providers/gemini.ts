import type { AIProviderInterface } from './base';

export function createGeminiProvider(): AIProviderInterface {
	return {
		metadata: {
			kind: 'gemini',
			name: 'Google Gemini',
			description: 'Architecture-only Gemini provider placeholder.',
			capabilities: {
				canChat: true,
				canJudge: true,
				canEvaluate: true,
				canEmbed: false
			},
			modelNames: []
		},
		isConfigured() {
			return false;
		}
	};
}
