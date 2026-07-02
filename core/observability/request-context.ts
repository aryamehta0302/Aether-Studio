import { AsyncLocalStorage } from 'async_hooks';

export interface RequestContextData {
  requestId: string;
  userId?: string;
  workspaceId?: string;
}

const contextStorage = new AsyncLocalStorage<RequestContextData>();

export class RequestContext {
  static run<T>(data: RequestContextData, fn: () => T): T {
    return contextStorage.run(data, fn);
  }

  static get(): RequestContextData | undefined {
    return contextStorage.getStore();
  }
}
