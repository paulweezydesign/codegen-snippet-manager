"use client";

import { useState } from "react";
import { ChevronRight, ChevronDown, Folder, FileCode, Trash2 } from "lucide-react";
import { TreeItem, Folder as FolderType } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";
import { deleteItem } from "@/lib/storage";

interface FolderTreeItemProps {
  item: TreeItem;
  userId: string;
  selectedId: string | null;
  onSelect: (item: TreeItem) => void;
  onRefresh: () => void;
  children?: TreeItem[];
  level?: number;
}

export function FolderTreeItem({
  item,
  userId,
  selectedId,
  onSelect,
  onRefresh,
  children = [],
  level = 0,
}: FolderTreeItemProps) {
  const [isOpen, setIsOpen] = useState(false);
  const isFolder = item.type === "folder";
  const isSelected = item.id === selectedId;
  const hasChildren = children.length > 0;

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm(`Are you sure you want to delete "${item.name}"?${isFolder && hasChildren ? " This will delete all nested items." : ""}`)) {
      deleteItem(userId, item.id);
      onRefresh();
      if (isSelected) {
        onSelect(null);
      }
    }
  };

  return (
    <div>
      <div
        className={cn(
          "flex items-center gap-1 rounded-md px-2 py-1.5 text-sm cursor-pointer hover:bg-accent group",
          isSelected && "bg-accent"
        )}
        style={{ paddingLeft: `${level * 12 + 8}px` }}
        onClick={() => onSelect(item)}
      >
        {isFolder && hasChildren ? (
          <Collapsible open={isOpen} onOpenChange={setIsOpen}>
            <CollapsibleTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-4 w-4 p-0"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsOpen(!isOpen);
                }}
              >
                {isOpen ? (
                  <ChevronDown className="h-3 w-3" />
                ) : (
                  <ChevronRight className="h-3 w-3" />
                )}
              </Button>
            </CollapsibleTrigger>
          </Collapsible>
        ) : (
          <div className="w-4" />
        )}

        {isFolder ? (
          <Folder className="h-4 w-4 text-muted-foreground" />
        ) : (
          <FileCode className="h-4 w-4 text-muted-foreground" />
        )}

        <span className="flex-1 truncate">{item.name}</span>

        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 opacity-0 group-hover:opacity-100"
          onClick={handleDelete}
        >
          <Trash2 className="h-3 w-3" />
        </Button>
      </div>

      {isFolder && hasChildren && isOpen && (
        <Collapsible open={isOpen}>
          <CollapsibleContent>
            {children.map((child) => (
              <FolderTreeItem
                key={child.id}
                item={child}
                userId={userId}
                selectedId={selectedId}
                onSelect={onSelect}
                onRefresh={onRefresh}
                children={[]}
                level={level + 1}
              />
            ))}
          </CollapsibleContent>
        </Collapsible>
      )}
    </div>
  );
}
