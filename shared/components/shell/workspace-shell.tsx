'use client';

import type { ReactNode } from 'react';
import { Sidebar } from './sidebar';
import { TopNavigation } from './top-navigation';
import { CommandPalette } from './command-palette';

function WorkspaceFooter() {
  return (
    <div className="border-t border-border bg-surface/60 px-4 py-3 text-xs text-muted-foreground">
      <div className="flex items-center justify-between gap-3">
        <span>Enterprise workspace shell</span>
        <span>Protected by RBAC</span>
      </div>
    </div>
  );
}

export function WorkspaceShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopNavigation />
        <main className="min-w-0 flex-1 bg-[linear-gradient(180deg,rgba(248,250,252,0.92),rgba(248,250,252,1))] dark:bg-[linear-gradient(180deg,rgba(15,23,42,0.92),rgba(15,23,42,1))]">
          {children}
          <WorkspaceFooter />
        </main>
      </div>
      <CommandPalette />
    </div>
  );
}
