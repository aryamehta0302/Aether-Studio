import type { AIProviderInterface } from './base';

export function createPhiProvider(): AIProviderInterface {
	return {
		metadata: {
			kind: 'phi',
			name: 'Phi',
			description: 'Architecture-only Phi provider placeholder.',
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
