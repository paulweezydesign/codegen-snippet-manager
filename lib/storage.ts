import { TreeItem, Folder, Snippet } from './types';

// Get storage key for user's snippets
function getStorageKey(userId: string): string {
  return `snippets_${userId}`;
}

// Get all items for a user
export function getAllItems(userId: string): TreeItem[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(getStorageKey(userId));
  return data ? JSON.parse(data) : [];
}

// Save all items for a user
export function saveAllItems(userId: string, items: TreeItem[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(getStorageKey(userId), JSON.stringify(items));
}

// Get item by ID
export function getItemById(userId: string, id: string): TreeItem | null {
  const items = getAllItems(userId);
  return items.find((item) => item.id === id) || null;
}

// Add item
export function addItem(userId: string, item: TreeItem): void {
  const items = getAllItems(userId);
  items.push(item);
  saveAllItems(userId, items);
}

// Update item
export function updateItem(userId: string, updatedItem: TreeItem): void {
  const items = getAllItems(userId);
  const index = items.findIndex((item) => item.id === updatedItem.id);
  if (index !== -1) {
    items[index] = updatedItem;
    saveAllItems(userId, items);
  }
}

// Delete item (and all children if folder)
export function deleteItem(userId: string, id: string): void {
  const items = getAllItems(userId);
  
  // Find all items to delete (item + descendants)
  const toDelete = new Set<string>([id]);
  let changed = true;
  
  while (changed) {
    changed = false;
    items.forEach((item) => {
      if (item.parentId && toDelete.has(item.parentId) && !toDelete.has(item.id)) {
        toDelete.add(item.id);
        changed = true;
      }
    });
  }
  
  const filtered = items.filter((item) => !toDelete.has(item.id));
  saveAllItems(userId, filtered);
}

// Move item to new parent
export function moveItem(userId: string, itemId: string, newParentId: string | null): void {
  const items = getAllItems(userId);
  const item = items.find((i) => i.id === itemId);
  if (item) {
    item.parentId = newParentId;
    item.updatedAt = new Date().toISOString();
    saveAllItems(userId, items);
  }
}

// Get children of a folder
export function getChildren(userId: string, parentId: string | null): TreeItem[] {
  const items = getAllItems(userId);
  return items.filter((item) => item.parentId === parentId);
}

// Build tree structure
export function buildTree(userId: string): TreeItem[] {
  return getChildren(userId, null);
}

// Export data
export function exportData(userId: string): string {
  const items = getAllItems(userId);
  return JSON.stringify(items, null, 2);
}

// Import data
export function importData(userId: string, jsonData: string, merge: boolean = false): { success: boolean; error?: string } {
  try {
    const imported = JSON.parse(jsonData) as TreeItem[];
    
    // Validate structure
    if (!Array.isArray(imported)) {
      return { success: false, error: 'Invalid data format' };
    }
    
    // Update userId for all items
    const updatedItems = imported.map(item => ({
      ...item,
      userId,
    }));
    
    if (merge) {
      const existing = getAllItems(userId);
      saveAllItems(userId, [...existing, ...updatedItems]);
    } else {
      saveAllItems(userId, updatedItems);
    }
    
    return { success: true };
  } catch (error) {
    return { success: false, error: 'Failed to parse JSON data' };
  }
}

// Search items
export function searchItems(userId: string, query: string): TreeItem[] {
  const items = getAllItems(userId);
  const lowerQuery = query.toLowerCase();
  
  return items.filter((item) => {
    if (item.name.toLowerCase().includes(lowerQuery)) return true;
    
    if (item.type === 'snippet') {
      const snippet = item as Snippet;
      if (snippet.code.toLowerCase().includes(lowerQuery)) return true;
      if (snippet.description?.toLowerCase().includes(lowerQuery)) return true;
      if (snippet.tags?.some(tag => tag.toLowerCase().includes(lowerQuery))) return true;
    }
    
    return false;
  });
}

