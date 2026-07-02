export class PromptRenderService {
  /**
   * Substitutes variables into a prompt template.
   * E.g. replacing {{USER_NAME}} with "Alice"
   */
  async renderTemplate(content: string, variables: Record<string, any>): Promise<string> {
    // Placeholder architecture for future runtime rendering
    let rendered = content;
    for (const [key, value] of Object.entries(variables)) {
      const regex = new RegExp(`{{${key}}}`, 'g');
      rendered = rendered.replace(regex, String(value));
    }
    return rendered;
  }
}

export const promptRenderService = new PromptRenderService();
