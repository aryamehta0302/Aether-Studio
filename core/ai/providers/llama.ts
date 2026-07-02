import type { AIProviderInterface } from './base';

export function createLlamaProvider(): AIProviderInterface {
	return {
		metadata: {
			kind: 'llama',
			name: 'Llama',
			description: 'Architecture-only Llama provider placeholder.',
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
