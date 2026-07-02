export interface ExecuteOptions {
  model: string;
  temperature: number;
  maxTokens: number;
  messages: Array<{ role: string; content: string }>;
  variables?: Record<string, any>;
}

export interface ExecuteResult {
  content: string;
  inputTokens: number;
  outputTokens: number;
  latencyMs: number;
  finishReason?: string;
  providerResponse?: any;
  error?: any;
}

export interface LLMProvider {
  id: string;
  name: string;
  execute(options: ExecuteOptions): Promise<ExecuteResult>;
}

class PlaceholderProvider implements LLMProvider {
  constructor(public id: string, public name: string) {}

  async execute(options: ExecuteOptions): Promise<ExecuteResult> {
    const start = Date.now();
    // Simulate network delay
    await new Promise(r => setTimeout(r, 500));
    const latencyMs = Date.now() - start;

    return {
      content: `[Simulated response from ${this.name} using ${options.model}]\n\nYour execution finished successfully.`,
      inputTokens: options.messages.reduce((acc, m) => acc + m.content.split(' ').length, 0),
      outputTokens: 15,
      latencyMs,
      finishReason: 'stop'
    };
  }
}

class PlaygroundProviderRegistry {
  private providers = new Map<string, LLMProvider>();

  register(provider: LLMProvider) {
    this.providers.set(provider.id, provider);
  }

  getProvider(id: string): LLMProvider {
    const provider = this.providers.get(id);
    if (!provider) throw new Error(`Provider ${id} not found`);
    return provider;
  }

  getAllProviders(): LLMProvider[] {
    return Array.from(this.providers.values());
  }
}

export const playgroundProviderRegistry = new PlaygroundProviderRegistry();

// Auto-register placeholders
playgroundProviderRegistry.register(new PlaceholderProvider('openai', 'OpenAI'));
playgroundProviderRegistry.register(new PlaceholderProvider('gemini', 'Google Gemini'));
playgroundProviderRegistry.register(new PlaceholderProvider('anthropic', 'Anthropic'));
playgroundProviderRegistry.register(new PlaceholderProvider('azure_openai', 'Azure OpenAI'));
playgroundProviderRegistry.register(new PlaceholderProvider('ollama', 'Ollama'));
playgroundProviderRegistry.register(new PlaceholderProvider('openrouter', 'OpenRouter'));
playgroundProviderRegistry.register(new PlaceholderProvider('custom', 'Custom Endpoint'));
