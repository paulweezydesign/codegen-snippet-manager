'use client';

import { FileCode } from 'lucide-react';

export function EmptyState() {
  return (
    <div className="flex-1 flex items-center justify-center">
      <div className="text-center space-y-4 max-w-md">
        <FileCode className="h-16 w-16 mx-auto text-muted-foreground" />
        <div className="space-y-2">
          <h3 className="text-xl font-semibold">No Snippet Selected</h3>
          <p className="text-sm text-muted-foreground">
            Select a snippet from the sidebar to view its contents, or create a new one to get started.
          </p>
        </div>
      </div>
    </div>
  );
}
