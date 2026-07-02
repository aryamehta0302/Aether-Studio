import {
  ArrowRightLeft,
  BarChart3,
  Brain,
  Command,
  FileSearch,
  LayoutDashboard,
  RotateCcw,
  Settings,
  ShieldCheck,
  Sparkles,
  SquareTerminal,
  type LucideIcon
} from 'lucide-react';
import type { Route } from 'next';

export interface NavItem {
  id: string;
  label: string;
  href?: Route;
  icon?: LucideIcon;
  badge?: string | number;
  permissions?: string[]; // E.g., ['ADMIN', 'AI_ENGINEER']
  children?: NavItem[];
  isGroup?: boolean;
}

export const navigationConfig: NavItem[] = [
  {
    id: 'overview',
    label: 'Overview',
    href: '/overview' as Route,
    icon: LayoutDashboard
  },
  {
    id: 'assistants',
    label: 'Assistants',
    href: '/assistants' as Route,
    icon: Sparkles
  },
  {
    id: 'knowledge',
    label: 'Knowledge',
    href: '/knowledge' as Route,
    icon: Brain
  },
  {
    id: 'prompt-studio',
    label: 'Prompt Studio',
    href: '/prompt-studio' as Route,
    icon: SquareTerminal
  },
  {
    id: 'playground',
    label: 'Playground',
    href: '/playground' as Route,
    icon: Command
  },
  {
    id: 'evaluations',
    label: 'Evaluations',
    href: '/evaluations' as Route,
    icon: ShieldCheck
  },
  {
    id: 'analytics',
    label: 'Analytics',
    href: '/analytics' as Route,
    icon: BarChart3
  },
  {
    id: 'conversation-replay',
    label: 'Conversation Replay',
    href: '/conversation-replay' as Route,
    icon: RotateCcw
  },
  {
    id: 'review-queue',
    label: 'Review Queue',
    href: '/review-queue' as Route,
    icon: FileSearch
  },
  {
    id: 'release-center',
    label: 'Release Center',
    href: '/release-center' as Route,
    icon: ArrowRightLeft
  },
  {
    id: 'settings',
    label: 'Settings',
    href: '/settings' as Route,
    icon: Settings
  }
];

export const quickActionsConfig = [
  { label: 'Open assistants', href: '/assistants' as Route },
  { label: 'Review queue', href: '/review-queue' as Route },
  { label: 'Launch playground', href: '/playground' as Route },
  { label: 'Open settings', href: '/settings' as Route }
];
