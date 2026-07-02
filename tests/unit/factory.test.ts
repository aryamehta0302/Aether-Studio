import { describe, it, expect } from 'vitest';
import { createAssistant } from '../factories';

describe('Assistant Factory', () => {
  it('should create an assistant with a valid structure', () => {
    const assistant = createAssistant({ name: 'Help Bot' });
    
    expect(assistant.id).toBeDefined();
    expect(assistant.name).toBe('Help Bot');
    expect(assistant.status).toBe('DRAFT');
  });
});
