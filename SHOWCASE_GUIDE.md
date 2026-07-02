# Aether Studio - Showcase & Testing Guide

This guide is designed to help you, or anyone evaluating Aether Studio, understand exactly how to log in and demonstrate the full capabilities of the enterprise platform.

## 1. Showcase Login Account

Since Aether Studio relies on Supabase Auth, you cannot simply hardcode a password in the database. Supabase handles the cryptography and issues a unique `UUID` for every user. 

For the most impressive showcase, we recommend the following flow:

### Recommended Login Setup
1. **Sign Up**: Navigate to your local Aether Studio instance (`http://localhost:3000`) and sign up using a professional demo email:
   - **Email:** `demo@acmecorp.com` (or your own email)
   - **Password:** `Admin@1234`
2. **Profile Generation**: Upon signing up, Supabase will securely generate an Auth token and Aether Studio will automatically create a `Profile` record in your database.
3. **Workspace Creation**: The onboarding flow will immediately prompt you to create an Enterprise Workspace.
   - Name it: **Acme Corp Enterprise**
   - Slug: **acme-corp**

*Note: If you previously used the `seed-enterprise.ts` script, you may notice it used a dummy ID (`00000000-00...`). For a live showcase, using the organic UI sign-up flow is highly recommended as it demonstrates the seamless Auth and onboarding architecture natively!*

---

## 2. Key Scenarios to Showcase

To properly demonstrate that Aether Studio is a **Production-Grade Enterprise Platform** (and not just a basic wrapper), walk through these specific testing scenarios:

### Scenario A: The AI Operations Lifecycle
*Goal: Show how an enterprise builds and governs an Assistant.*
1. **Prompt Studio**: Navigate to Prompts and create a new system prompt for a "Customer Support Agent". Save it and show the versioning system (V1, V2).
2. **Knowledge Hub**: Upload a dummy PDF or text file (e.g., "Company Refund Policy"). Show how the platform prepares it for vector ingestion.
3. **Assistant Assembly**: Go to Assistants, create a new Assistant, and bind the Prompt and Knowledge Source you just created.
4. **Playground**: Open the Playground, select your new Assistant, and run a test query. Show the trace execution logs on the right panel.

### Scenario B: Enterprise Governance & Approvals
*Goal: Demonstrate that changes cannot just bypass security.*
1. **Review Queue**: Attempt to push a destructive change to an Assistant or Prompt. Show how it lands in the **Review Queue** as `PENDING`.
2. **Approval Flow**: Act as a manager, click into the Review Queue, leave a comment ("Looks good for prod"), and approve the change.

### Scenario C: CI/CD Release Center
*Goal: Highlight the DevOps capabilities of the platform.*
1. **Deploy a Release**: Go to the Release Center and create a new Release package mapping to your Assistant.
2. **Environment Promotion**: Deploy the Assistant specifically to the `STAGING` environment.
3. **Rollback**: Show the deployment history and point out the `Rollback` button, explaining how enterprises can instantly revert rogue AI models.

### Scenario D: Observability & Analytics
*Goal: Prove the system tracks everything.*
1. **Conversation Replay**: Navigate to the Conversations tab. Show the immutable log of the Playground chat you had earlier, including latency, token usage, and user feedback.
2. **Analytics Dashboard**: Open the Workspace Overview. Highlight the aggregated widgets showing active deployments, pending reviews, and dataset counts.

---

## 3. Talking Points During the Demo

If you are presenting this to stakeholders or potential employers, emphasize these architectural wins:

- **Feature-First Architecture**: "The codebase is deeply decoupled. UI components never talk to the database directly; everything passes through secure, isolated Service Layers."
- **Strict Referential Integrity**: "If an employee deletes a Prompt, the database prevents orphans. Everything is strictly bound using Prisma."
- **Security by Design**: "Server actions are wrapped in a `SecureAction` boundary that enforces authorization, catches domain errors safely, and sanitizes inputs before they hit the Postgres database."
- **Extensible**: "The platform is ready for any LLM. The underlying schemas support OpenAI, Anthropic, or local models via Ollama effortlessly."

---

## Troubleshooting

### "Email rate limit exceeded" during Sign Up
If you receive an email rate limit error when signing up, this is because Supabase's free tier strictly limits the number of confirmation emails sent per hour (usually 3). 
**To bypass this for testing:**
1. Go to your [Supabase Dashboard](https://supabase.com/dashboard).
2. Navigate to **Authentication** > **Providers** > **Email**.
3. Toggle OFF **Confirm email**.
4. Click **Save**. 

You will now be able to sign up instantly without triggering any email rate limits!
