'use client';

import { TreeItem } from '@/lib/types';
import { FolderTreeItem } from './folder-tree-item';
import { getChildren } from '@/lib/storage';

interface FolderTreeProps {
  userId: string;
  items: TreeItem[];
  selectedItem: TreeItem | null;
  onSelectItem: (item: TreeItem | null) => void;
  onRefresh: () => void;
}

export function FolderTree({ userId, items, selectedItem, onSelectItem, onRefresh }: FolderTreeProps) {
  if (items.length === 0) {
    return (
      <div className="text-sm text-muted-foreground text-center py-8">
        No items yet. Create a folder or snippet to get started.
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {items.map((item) => (
        <FolderTreeItem
          key={item.id}
          item={item}
          userId={userId}
          selectedId={selectedItem?.id || null}
          onSelect={onSelectItem}
          onRefresh={onRefresh}
          children={getChildren(userId, item.id)}
        />
      ))}
    </div>
  );
}
