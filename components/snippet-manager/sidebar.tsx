'use client';

import { useState, useEffect } from 'react';
import { FolderPlus, FilePlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { FolderTree } from './folder-tree';
import { CreateFolderDialog } from './create-folder-dialog';
import { CreateSnippetDialog } from './create-snippet-dialog';
import { TreeItem } from '@/lib/types';
import { buildTree } from '@/lib/storage';

interface SidebarProps {
  userId: string;
  selectedItem: TreeItem | null;
  onSelectItem: (item: TreeItem | null) => void;
}

export function Sidebar({ userId, selectedItem, onSelectItem }: SidebarProps) {
  const [items, setItems] = useState<TreeItem[]>([]);
  const [showCreateFolder, setShowCreateFolder] = useState(false);
  const [showCreateSnippet, setShowCreateSnippet] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
    const rootItems = buildTree(userId);
    setItems(rootItems);
  }, [userId, refreshTrigger]);

  const handleRefresh = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <>
      <div className="w-64 border-r bg-muted/10 flex flex-col">
        <div className="p-4 space-y-2">
          <Button
            variant="outline"
            size="sm"
            className="w-full justify-start"
            onClick={() => setShowCreateFolder(true)}
          >
            <FolderPlus className="mr-2 h-4 w-4" />
            New Folder
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="w-full justify-start"
            onClick={() => setShowCreateSnippet(true)}
          >
            <FilePlus className="mr-2 h-4 w-4" />
            New Snippet
          </Button>
        </div>
        
        <Separator />
        
        <ScrollArea className="flex-1">
          <div className="p-2">
            <FolderTree
              userId={userId}
              items={items}
              selectedItem={selectedItem}
              onSelectItem={onSelectItem}
              onRefresh={handleRefresh}
            />
          </div>
        </ScrollArea>
      </div>

      <CreateFolderDialog
        open={showCreateFolder}
        onOpenChange={setShowCreateFolder}
        userId={userId}
        parentId={selectedItem?.type === 'folder' ? selectedItem.id : null}
        onSuccess={handleRefresh}
      />

      <CreateSnippetDialog
        open={showCreateSnippet}
        onOpenChange={setShowCreateSnippet}
        userId={userId}
        parentId={selectedItem?.type === 'folder' ? selectedItem.id : null}
        onSuccess={handleRefresh}
      />
    </>
  );
}
