import type { AIProviderMetadata } from '../providers/base';

export const modelRegistry: Record<string, AIProviderMetadata> = {
  gemini: {
    kind: 'gemini',
    name: 'Google Gemini',
    description: 'Enterprise model provider placeholder.',
    capabilities: {
      canChat: true,
      canJudge: true,
      canEvaluate: true,
      canEmbed: false
    },
    modelNames: []
  },
  llama: {
    kind: 'llama',
    name: 'Llama',
    description: 'Open model provider placeholder.',
    capabilities: {
      canChat: true,
      canJudge: true,
      canEvaluate: true,
      canEmbed: false
    },
    modelNames: []
  },
  phi: {
    kind: 'phi',
    name: 'Phi',
    description: 'Compact model provider placeholder.',
    capabilities: {
      canChat: true,
      canJudge: true,
      canEvaluate: true,
      canEmbed: false
    },
    modelNames: []
  }
};
