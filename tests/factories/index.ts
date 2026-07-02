import { v4 as uuidv4 } from 'uuid';

export const createWorkspace = (overrides = {}) => ({
  id: uuidv4(),
  name: 'Test Workspace',
  slug: 'test-workspace',
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides
});

export const createProfile = (overrides = {}) => ({
  id: uuidv4(),
  email: 'test@example.com',
  name: 'Test User',
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides
});

export const createAssistant = (overrides = {}) => ({
  id: uuidv4(),
  workspaceId: uuidv4(),
  name: 'Test Assistant',
  description: 'A test assistant',
  status: 'DRAFT',
  createdById: uuidv4(),
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides
});
