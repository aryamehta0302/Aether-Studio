export type AIProviderKind = 'gemini' | 'llama' | 'phi';

export type AIModelCapabilities = {
  canChat: boolean;
  canJudge: boolean;
  canEvaluate: boolean;
  canEmbed: boolean;
};

export type AIProviderMetadata = {
  kind: AIProviderKind;
  name: string;
  description: string;
  capabilities: AIModelCapabilities;
  modelNames: string[];
};

export type AIProviderInterface = {
  metadata: AIProviderMetadata;
  isConfigured(): boolean;
};

export type AIJudgeInterface = {
  evaluate: (input: { prompt: string; response: string; context?: string }) => Promise<{ score: number; notes: string[] }>;
};

export type AIEvaluationInterface = {
  run: (input: { prompt: string; response: string; model: string }) => Promise<{ score: number; reason: string }>;
};

export type AIPromptInterface = {
  createSystemPrompt: (input: { feature: string; intent: string }) => string;
};
