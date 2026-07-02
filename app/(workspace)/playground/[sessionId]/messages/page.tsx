import { DashboardLayout, DashboardSection, DashboardCard } from '@/shared/components/dashboard';
import { playgroundConversationService } from '@/features/playground/services/playground.conversation.service';
import { Button, Input } from '@/shared/ui';
import { runPlaygroundExecutionAction } from '@/features/playground/actions/playground.actions';
import { playgroundProviderRegistry } from '@/features/playground/providers';

export default async function PlaygroundMessagesPage({ params }: { params: Promise<{ sessionId: string }> }) {
  const messages = await playgroundConversationService.getConversation((await params).sessionId);
  const providers = playgroundProviderRegistry.getAllProviders();

  async function handleSubmit(formData: FormData) {
    'use server';
    const msg = formData.get('message') as string;
    const provider = formData.get('provider') as string;
    if (!msg || !provider) return;
    await runPlaygroundExecutionAction((await params).sessionId, msg, provider, 'default-model');
  }

  return (
    <DashboardLayout>
      <DashboardSection title="Conversation" description="Interact with the assistant.">
        <DashboardCard className="flex flex-col h-[600px] p-0 overflow-hidden">
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/30">
            {messages.map((m, i) => (
              <div key={m.id || i} className={`flex flex-col ${m.role === 'USER' ? 'items-end' : 'items-start'}`}>
                <div className={`text-xs text-muted-foreground mb-1 ${m.role === 'USER' ? 'mr-1' : 'ml-1'}`}>{m.role}</div>
                <div className={`px-4 py-2 rounded-2xl max-w-[80%] whitespace-pre-wrap ${m.role === 'USER' ? 'bg-primary text-primary-foreground' : 'bg-surface border border-border'}`}>
                  {m.content}
                </div>
              </div>
            ))}
            {messages.length === 0 && (
              <div className="flex h-full items-center justify-center text-muted-foreground">
                No messages yet. Send a message to begin execution.
              </div>
            )}
          </div>

          <div className="border-t border-border p-4 bg-background">
            <form action={handleSubmit} className="flex gap-2">
              <select name="provider" className="h-10 rounded-md border border-border bg-background px-3 py-2 text-sm" required>
                {providers.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
              <Input name="message" placeholder="Type a message..." className="flex-1" required />
              <Button type="submit">Send</Button>
            </form>
          </div>
          
        </DashboardCard>
      </DashboardSection>
    </DashboardLayout>
  );
}
