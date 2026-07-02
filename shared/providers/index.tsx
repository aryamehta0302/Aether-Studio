'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { type ReactNode, createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ThemeProvider as NextThemeProvider } from 'next-themes';
import { Toaster } from 'sonner';

import { TooltipProvider } from '@/shared/ui';

type ModalContextValue = {
  openModal: (id: string) => void;
  closeModal: () => void;
  activeModalId: string | null;
};
const ModalContext = createContext<ModalContextValue | null>(null);
export function useModal() {
  const context = useContext(ModalContext);
  if (!context) throw new Error('useModal must be used within ModalProvider');
  return context;
}

function ModalProvider({ children }: { children: ReactNode }) {
  const [activeModalId, setActiveModalId] = useState<string | null>(null);
  const value = useMemo<ModalContextValue>(
    () => ({
      activeModalId,
      openModal: setActiveModalId,
      closeModal: () => setActiveModalId(null)
    }),
    [activeModalId]
  );
  return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>;
}

type CommandPaletteContextValue = {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
};
const CommandPaletteContext = createContext<CommandPaletteContextValue | null>(null);
export function useCommandPalette() {
  const context = useContext(CommandPaletteContext);
  if (!context) throw new Error('useCommandPalette must be used within CommandPaletteProvider');
  return context;
}
function CommandPaletteProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const value = useMemo<CommandPaletteContextValue>(
    () => ({
      isOpen,
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
      toggle: () => setIsOpen((current) => !current)
    }),
    [isOpen]
  );
  return <CommandPaletteContext.Provider value={value}>{children}</CommandPaletteContext.Provider>;
}

type AIContextValue = { ready: false };
const AIContext = createContext<AIContextValue>({ ready: false });
export function useAI() {
  return useContext(AIContext);
}
function AIProvider({ children }: { children: ReactNode }) {
  return <AIContext.Provider value={{ ready: false }}>{children}</AIContext.Provider>;
}

export function AppProviders({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <NextThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange storageKey="aether-theme">
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <ModalProvider>
            <CommandPaletteProvider>
              <AIProvider>
                {children}
                <Toaster richColors position="top-right" closeButton />
              </AIProvider>
            </CommandPaletteProvider>
          </ModalProvider>
        </TooltipProvider>
      </QueryClientProvider>
    </NextThemeProvider>
  );
}
