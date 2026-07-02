# 13 - Demo Script (5 Minutes)

## 0:00 - 0:30 | The Hook & Problem
"Hello team. Over the last year, we've seen enterprises rush to integrate LLMs. But the operational tooling is entirely broken. Prompts are copy-pasted in Slack, changes go straight to production without peer review, and vendor lock-in is a constant threat. Enter **Aether Studio**, the centralized control plane for enterprise AI operations."

## 0:30 - 1:30 | The Architecture 
"Before diving into the UI, let me explain what's powering this. We are running a **Next.js App Router** architecture on Vercel, paired with **Supabase PostgreSQL**. We've eliminated traditional REST API overhead by using strictly typed **Server Actions**. Security is handled at the **Edge** via Middleware, intercepting JWTs in sub-milliseconds. Our codebase uses a strict **Feature-First** domain structure to ensure maintainability."

## 1:30 - 3:00 | Authoring & Playground (Demo)
"Let's look at the product. I'm logged in as an AI Engineer. Here in the **Prompt Studio**, I author a new version of our Customer Support prompt. Instead of testing blindly, I jump to the **Playground**. Behind the scenes, our **AI Provider Factory** routes this execution to our LLM of choice—completely abstracted from the UI. The trace is fast, responsive, and logs exact token usage."

## 3:00 - 4:00 | Governance & Releases (Demo)
"I can't just deploy this. Our Server Action RBAC prevents it. I submit it to the **Review Queue**. Now, switching to the Product Manager persona, I see the diff, review the evaluation metrics, and approve it. Finally, we go to the **Release Center** and promote it to Staging. This is treating AI like software engineering."

## 4:00 - 5:00 | Future & Conclusion
"Our architecture is stateless, secure, and ready to scale. Future iterations will decouple the evaluation engine into async worker queues for massive dataset processing. Aether Studio solves the AI governance gap, enabling enterprises to innovate safely. Thank you, I'll now take any questions."
