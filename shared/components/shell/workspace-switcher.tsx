'use client';

import { ChevronDown } from 'lucide-react';
import { useWorkspace } from '@/core/workspace/context';
import { Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/shared/ui';

export function WorkspaceSwitcher() {
  const { currentWorkspace, workspaces } = useWorkspace();

  if (!currentWorkspace) {
    return (
      <Button variant="outline" className="h-auto w-full justify-between rounded-2xl border-border/70 px-3 py-3 text-left">
        <span className="flex min-w-0 items-center gap-3">
          <span className="flex h-9 w-9 animate-pulse items-center justify-center rounded-xl bg-muted" />
          <span className="min-w-0 space-y-1">
            <span className="block h-4 w-24 animate-pulse rounded bg-muted" />
            <span className="block h-3 w-32 animate-pulse rounded bg-muted" />
          </span>
        </span>
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="h-auto w-full justify-between rounded-2xl border-border/70 px-3 py-3 text-left">
          <span className="flex min-w-0 items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-sm font-semibold text-primary-foreground">
              {currentWorkspace.name.substring(0, 2).toUpperCase()}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium text-foreground">{currentWorkspace.name}</span>
              <span className="block truncate text-xs text-muted-foreground">Primary operations workspace</span>
            </span>
          </span>
          <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-72">
        <DropdownMenuLabel>Switch workspace</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {workspaces.map((workspace) => (
          <DropdownMenuItem key={workspace.id} className="flex flex-col items-start gap-1 py-2">
            <span className="font-medium text-foreground">{workspace.name}</span>
            <span className="text-xs text-muted-foreground">{workspace.slug}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
