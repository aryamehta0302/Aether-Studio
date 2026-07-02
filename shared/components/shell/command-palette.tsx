'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Command } from 'cmdk';
import { Search } from 'lucide-react';
import { useCommandPalette } from '@/shared/providers';
import { navigationConfig, quickActionsConfig } from '@/shared/config/navigation';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/shared/ui';

export function CommandPalette() {
  const { isOpen, close, toggle } = useCommandPalette();
  const router = useRouter();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        toggle();
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, [toggle]);

  const runCommand = (command: () => void) => {
    close();
    command();
  };

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    // Only set mounted if we actually need client-side rendering protection
    const timeout = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timeout);
  }, []);

  if (!mounted) return null;

  return (
    <Dialog open={isOpen} onOpenChange={close}>
      <DialogContent className="overflow-hidden p-0 shadow-elevated border-border/80 sm:max-w-2xl sm:rounded-3xl gap-0">
        <DialogTitle className="sr-only">Command Palette</DialogTitle>
        <DialogDescription className="sr-only">Search and navigate the workspace.</DialogDescription>
        <Command
          className="flex h-full w-full flex-col bg-background text-foreground"
          shouldFilter={true}
        >
          <div className="flex items-center border-b border-border px-3">
            <Search className="mr-2 h-4 w-4 shrink-0 text-muted-foreground" />
            <Command.Input
              value={query}
              onValueChange={setQuery}
              className="flex h-12 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="Search workspace, actions, or jump to..."
              autoFocus
            />
          </div>
          <Command.List className="max-h-[300px] overflow-y-auto overflow-x-hidden p-2">
            <Command.Empty className="py-6 text-center text-sm text-muted-foreground">
              No results found.
            </Command.Empty>
            
            <Command.Group heading="Quick Actions" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground">
              {quickActionsConfig.map((action) => (
                <Command.Item
                  key={action.label}
                  value={action.label}
                  onSelect={() => runCommand(() => router.push(action.href))}
                  className="relative flex cursor-pointer select-none items-center rounded-xl px-2 py-2 text-sm outline-none aria-selected:bg-surface-elevated aria-selected:text-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
                >
                  {action.label}
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="Navigation" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground">
              {navigationConfig.map((item) => {
                const Icon = item.icon;
                return (
                  <Command.Item
                    key={item.id}
                    value={item.label}
                    onSelect={() => item.href && runCommand(() => router.push(item.href as string as any))}
                    className="relative flex cursor-pointer select-none items-center rounded-xl px-2 py-2 text-sm outline-none aria-selected:bg-surface-elevated aria-selected:text-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
                  >
                    {Icon && <Icon className="mr-2 h-4 w-4 shrink-0 text-muted-foreground" />}
                    {item.label}
                  </Command.Item>
                );
              })}
            </Command.Group>
          </Command.List>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
