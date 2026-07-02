'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Command } from 'lucide-react';
import { cn } from '@/shared/lib/cn';
import { navigationConfig } from '@/shared/config/navigation';
import { WorkspaceSwitcher } from './workspace-switcher';
import { Button, Card, CardContent, toast } from '@/shared/ui';
import { useSupabaseUser } from '@/core/supabase/hooks';

function AvatarBlock({ name, image }: { name?: string | null; image?: string | null }) {
  const initials = (name ?? image ?? 'AS')
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border/70 bg-surface-elevated text-sm font-semibold text-foreground">
      <span>{initials}</span>
    </div>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const { user } = useSupabaseUser();

  return (
    <aside className="flex h-full w-[18.5rem] flex-col border-r border-border bg-surface/95 px-4 py-5 backdrop-blur">
      <div className="space-y-5">
        <div className="space-y-1 px-2">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">Aether Studio</p>
          <h2 className="text-lg font-semibold text-foreground">Enterprise AI Operations</h2>
        </div>
        <WorkspaceSwitcher />
      </div>

      <nav className="mt-6 flex flex-1 flex-col gap-1">
        {navigationConfig.map((route) => {
          if (!route.href) return null;
          const active = pathname === route.href || pathname?.startsWith(`${route.href}/`);
          const Icon = route.icon;
          return (
            <Link
              key={route.id}
              href={route.href}
              className={cn(
                'flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition-colors',
                active ? 'bg-primary text-primary-foreground shadow-soft' : 'text-muted-foreground hover:bg-surface-elevated hover:text-foreground'
              )}
            >
              {Icon && <Icon className="h-4 w-4 shrink-0" />}
              <span>{route.label}</span>
              {route.badge && (
                <span className="ml-auto flex h-5 items-center justify-center rounded-full bg-primary/20 px-2 text-[10px] font-medium text-primary-foreground">
                  {route.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-3 border-t border-border pt-4">
        <Card className="border-border/70 bg-card/80 shadow-soft">
          <CardContent className="flex items-center gap-3 p-3">
            <AvatarBlock name={user?.user_metadata?.full_name ?? user?.email} image={user?.user_metadata?.avatar_url ?? undefined} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">{user?.user_metadata?.full_name ?? 'Workspace user'}</p>
              <p className="truncate text-xs text-muted-foreground">{user?.email ?? 'authentication pending'}</p>
            </div>
          </CardContent>
        </Card>
        <Button variant="outline" className="w-full justify-start rounded-2xl" onClick={() => toast('Command palette is available from the header.') }>
          <Command className="h-4 w-4" />
          Command Palette Ready
        </Button>
      </div>
    </aside>
  );
}
