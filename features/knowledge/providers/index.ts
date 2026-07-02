import { KnowledgeSourceType } from '@prisma/client';

export interface SyncProvider {
  type: KnowledgeSourceType;
  name: string;
  description: string;
  // This would eventually have methods like:
  // validateConfiguration(config: any): boolean;
  // triggerSync(sourceId: string, config: any): Promise<void>;
}

const placeholderProviders: SyncProvider[] = [
  { type: 'FILE', name: 'Local File', description: 'Upload individual files like PDF, DOCX, CSV.' },
  { type: 'WEBSITE', name: 'Website URL', description: 'Crawl and index a specific webpage.' },
  { type: 'NOTION', name: 'Notion Workspace', description: 'Sync pages and databases from Notion.' },
  { type: 'GOOGLE_DRIVE', name: 'Google Drive', description: 'Sync folders and documents from Google Drive.' },
  { type: 'API', name: 'Custom API', description: 'Fetch knowledge from a custom REST endpoint.' }
];

export class ProviderRegistry {
  private providers = new Map<KnowledgeSourceType, SyncProvider>();

  constructor() {
    placeholderProviders.forEach(p => this.register(p));
  }

  register(provider: SyncProvider) {
    this.providers.set(provider.type, provider);
  }

  getProvider(type: KnowledgeSourceType): SyncProvider | undefined {
    return this.providers.get(type);
  }

  getAllProviders(): SyncProvider[] {
    return Array.from(this.providers.values());
  }
}

export const providerRegistry = new ProviderRegistry();
