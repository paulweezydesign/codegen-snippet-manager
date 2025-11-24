'use client';

import { TreeItem, Snippet as SnippetType } from '@/lib/types';
import { SnippetViewer } from './snippet-viewer';
import { EmptyState } from './empty-state';

interface MainPanelProps {
  userId: string;
  selectedItem: TreeItem | null;
  onUpdateItem: () => void;
}

export function MainPanel({ userId, selectedItem, onUpdateItem }: MainPanelProps) {
  if (!selectedItem) {
    return <EmptyState />;
  }

  if (selectedItem.type === 'folder') {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center space-y-2">
          <h3 className="text-lg font-semibold">{selectedItem.name}</h3>
          <p className="text-sm text-muted-foreground">
            This is a folder. Select a snippet to view its contents.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-hidden">
      <SnippetViewer snippet={selectedItem as SnippetType} />
    </div>
  );
}
