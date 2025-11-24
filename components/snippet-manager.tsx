'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/auth-context';
import { Header } from './snippet-manager/header';
import { Sidebar } from './snippet-manager/sidebar';
import { MainPanel } from './snippet-manager/main-panel';
import { TreeItem } from '@/lib/types';

export function SnippetManager() {
  const { user } = useAuth();
  const [selectedItem, setSelectedItem] = useState<TreeItem | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  if (!user) return null;

  return (
    <div className="flex h-screen flex-col bg-background">
      <Header 
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />
      <div className="flex flex-1 overflow-hidden">
        {sidebarOpen && (
          <Sidebar
            userId={user.id}
            selectedItem={selectedItem}
            onSelectItem={setSelectedItem}
          />
        )}
        <MainPanel
          userId={user.id}
          selectedItem={selectedItem}
          onUpdateItem={() => {
            // Refresh will be handled by state management
          }}
        />
      </div>
    </div>
  );
}

