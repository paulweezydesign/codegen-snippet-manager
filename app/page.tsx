'use client';

import { useAuth } from '@/contexts/auth-context';
import { AuthDialog } from '@/components/auth/auth-dialog';
import { SnippetManager } from '@/components/snippet-manager';

export default function Home() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AuthDialog open={true} />;
  }

  return <SnippetManager />;
}
