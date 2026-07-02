import { environment } from '@/core/config/env';

import type { AIProviderInterface, AIProviderKind } from './base';
import { modelRegistry } from '@/core/ai/registry/model-registry';

import { createGeminiProvider } from './gemini';
import { createLlamaProvider } from './llama';
import { createPhiProvider } from './phi';

export function createAIProvider(kind: AIProviderKind): AIProviderInterface {
	switch (kind) {
		case 'gemini':
			return createGeminiProvider();
		case 'llama':
			return createLlamaProvider();
		case 'phi':
			return createPhiProvider();
		default: {
			const _exhaustiveCheck: never = kind;
			return _exhaustiveCheck;
		}
	}
}

export function getDefaultAIProviderKind(): AIProviderKind {
	if (environment.GEMINI_API_KEY) return 'gemini';
	if (environment.LLAMA_API_KEY) return 'llama';
	return 'phi';
}

export const aiModelRegistry = modelRegistry;
