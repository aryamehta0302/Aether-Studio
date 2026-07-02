# Technical Debt Register

## Pending Items for V1.1
1. **Live LLM Integration**: The `LLMProvider` is currently mocked. Ready to swap for OpenAI/Anthropic SDKs.
2. **Vector DB Driver**: The `KnowledgeSource` sync logic needs bindings for Pinecone/Milvus.
3. **Redis Caching**: `AnalyticsCacheService` and `MemoryRateLimiter` require Redis integration for distributed scale.
4. **Billing Module**: Stripe webhook ingestion needs to be tied to Workspace quotas.

### Verdict
✅ Debt is explicitly known, localized behind Interfaces, and easily actionable.
