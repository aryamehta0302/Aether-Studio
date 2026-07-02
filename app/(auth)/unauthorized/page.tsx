"use client";

import { Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui';

export default function UnauthorizedPage() {
  return (
    <Card className="w-full max-w-xl border-border/70 bg-card/95 shadow-elevated">
      <CardHeader>
        <CardTitle>Access restricted</CardTitle>
        <CardDescription>
          Your account does not have permission to view this workspace route. Contact an administrator if you believe this is an error.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button onClick={() => window.location.assign('/sign-in')}>
          Return to sign in
        </Button>
      </CardContent>
    </Card>
  );
}