import type { AIPromptInterface } from '../providers/base';

export const promptArchitecture: AIPromptInterface = {
  createSystemPrompt({ feature, intent }) {
    return `Feature: ${feature}\nIntent: ${intent}`;
  }
};
