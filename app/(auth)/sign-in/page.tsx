"use client";

import { ArrowRight, Building2, CheckCircle2, ShieldCheck, Mail, Github, Lock } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

import { createSupabaseBrowserClient } from '@/core/supabase/browser';
import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Input, toast } from '@/shared/ui';

const benefits = [
  'Role-aware access across workspace modules',
  'Secure session handling with Supabase Auth',
  'Enterprise-ready shell for AI operations teams'
];

type AuthMode = 'password' | 'magic-link';

export default function SignInPage() {
  const supabase = createSupabaseBrowserClient();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>('password');

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast('Please enter both email and password.');
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);

    if (error) {
      toast(error.message);
    } else {
      router.push('/overview');
      router.refresh();
    }
  };

  const handleOAuthLogin = async (provider: 'google' | 'github') => {
    await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/api/auth/callback?next=/overview`,
      },
    });
  };

  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast('Please enter an email address');
      return;
    }
    
    setLoading(true);
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/api/auth/callback?next=/overview`,
      }
    });
    setLoading(false);
    
    if (error) {
      toast(error.message);
    } else {
      toast('Magic link sent to your email.');
    }
  };

  return (
    <div className="grid w-full max-w-5xl gap-8 lg:grid-cols-[1.15fr_0.85fr]">
      <section className="space-y-8">
        <div className="space-y-4">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            <Building2 className="h-3.5 w-3.5" />
            Aether Studio
          </p>
          <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">Sign in to your enterprise AI workspace</h1>
          <p className="max-w-xl text-sm leading-6 text-muted-foreground">
            Access assistants, prompt governance, knowledge operations, and evaluation tooling from a single secured workspace.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {benefits.map((benefit) => (
            <Card key={benefit} className="border-border/70 bg-surface/80 shadow-soft">
              <CardContent className="flex items-start gap-3 p-4 text-sm text-foreground">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-600 shrink-0" />
                <span>{benefit}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Card className="border-border/70 bg-card/95 shadow-elevated">
        <CardHeader className="space-y-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <CardTitle className="text-2xl">Continue securely</CardTitle>
          <CardDescription>
            Sign in with your credentials or use an alternative authentication method.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          {/* Auth Mode Tabs */}
          <div className="flex rounded-lg border border-border bg-surface p-1">
            <button
              type="button"
              onClick={() => setAuthMode('password')}
              className={`flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                authMode === 'password'
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Password
            </button>
            <button
              type="button"
              onClick={() => setAuthMode('magic-link')}
              className={`flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                authMode === 'magic-link'
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Magic Link
            </button>
          </div>

          {/* Password Login Form */}
          {authMode === 'password' && (
            <form onSubmit={handlePasswordLogin} className="space-y-3">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder="name@enterprise.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-9 h-11"
                  required
                />
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-9 h-11"
                  required
                />
              </div>
              <Button type="submit" className="w-full justify-between h-11" disabled={loading}>
                {loading ? 'Signing in...' : 'Sign In'}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>
          )}

          {/* Magic Link Form */}
          {authMode === 'magic-link' && (
            <form onSubmit={handleMagicLink} className="space-y-3">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder="name@enterprise.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-9 h-11"
                  required
                />
              </div>
              <Button type="submit" className="w-full justify-between h-11" disabled={loading}>
                {loading ? 'Sending link...' : 'Continue with Email'}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>
          )}
          
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
            </div>
          </div>

          <div className="space-y-3">
            <Button className="w-full justify-between h-11" variant="outline" onClick={() => handleOAuthLogin('google')}>
              Google Workspace
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button className="w-full justify-between h-11" variant="outline" onClick={() => handleOAuthLogin('github')}>
              GitHub Enterprise
              <Github className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
