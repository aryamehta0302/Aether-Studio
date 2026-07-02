'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useMemo, useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { Bell, Command, LogOut, MoonStar, Search, Settings, SunMedium, LifeBuoy, ChevronDown } from 'lucide-react';
import { navigationConfig } from '@/shared/config/navigation';
import { useSupabaseUser } from '@/core/supabase/hooks';
import { useCommandPalette } from '@/shared/providers';
import {
  Badge,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Input,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/shared/ui';

function SearchBar({ placeholder = 'Search workspace...' }: { placeholder?: string }) {
  return (
    <div className="relative w-full max-w-xl">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input className="h-11 rounded-2xl bg-background pl-9 shadow-none" placeholder={placeholder} aria-label={placeholder} />
    </div>
  );
}

function NotificationArea() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" aria-label="Notifications" className="rounded-2xl">
          <Bell className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <DropdownMenuLabel>Notifications</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <div className="space-y-2 p-2">
          <div className="rounded-xl border border-border/70 bg-surface p-3 text-sm">
            <p className="font-medium text-foreground">No active alerts</p>
            <p className="text-xs text-muted-foreground">Your workspace is in a stable state.</p>
          </div>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const isDark = theme === 'dark';
  return (
    <Button variant="outline" size="icon" aria-label="Toggle theme" className="rounded-2xl" onClick={() => setTheme(isDark ? 'light' : 'dark')}>
      {!mounted ? <div className="h-4 w-4" /> : isDark ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
    </Button>
  );
}

function ProfileMenu() {
  const { user, supabase } = useSupabaseUser();
  const { setTheme } = useTheme();
  const router = useRouter();

  const initials = (user?.user_metadata?.full_name ?? user?.email ?? 'AS')
    .split(' ')
    .slice(0, 2)
    .map((part: string) => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-auto gap-3 rounded-2xl px-2 py-2 text-left">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border/70 bg-surface-elevated text-xs font-semibold text-foreground">
            <span>{initials}</span>
          </div>
          <ChevronDown className="hidden h-4 w-4 text-muted-foreground sm:block" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel>
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{user?.user_metadata?.full_name ?? 'Workspace User'}</p>
            <p className="text-xs leading-none text-muted-foreground">{user?.email}</p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => setTheme('light')}>
          <SunMedium className="mr-2 h-4 w-4" />
          Light mode
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme('dark')}>
          <MoonStar className="mr-2 h-4 w-4" />
          Dark mode
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/settings">
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={async () => {
          await supabase.auth.signOut();
          router.push('/sign-in');
        }}>
          <LogOut className="mr-2 h-4 w-4" />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function TopNavigation() {
  const { open: openPalette } = useCommandPalette();

  return (
    <header className="flex h-20 items-center border-b border-border bg-background px-4 shadow-[0_1px_0_rgba(15,23,42,0.04)] sm:px-6 lg:px-8">
      <div className="flex w-full items-center gap-4">
        <SearchBar placeholder="Search workspace, records, or actions" />
        <div className="ml-auto flex items-center gap-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" className="hidden rounded-2xl sm:inline-flex" onClick={openPalette}>
                <Command className="h-4 w-4" />
                Command palette
                <Badge variant="secondary" className="ml-2 rounded-full px-2 py-0.5 text-[10px] uppercase tracking-[0.2em]">
                  K
                </Badge>
              </Button>
            </TooltipTrigger>
            <TooltipContent>Open command palette</TooltipContent>
          </Tooltip>
          <NotificationArea />
          <ThemeToggle />
          <ProfileMenu />
        </div>
      </div>
    </header>
  );
}
