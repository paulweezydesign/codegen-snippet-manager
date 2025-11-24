// Authentication Types
export interface User {
  id: string;
  username: string;
  passwordHash: string;
  createdAt: string;
}

export interface Session {
  userId: string;
  token: string;
  expiresAt: string;
}

// Snippet Manager Types
export interface Folder {
  id: string;
  name: string;
  parentId: string | null;
  type: 'folder';
  createdAt: string;
  updatedAt: string;
  userId: string;
}

export interface Snippet {
  id: string;
  name: string;
  parentId: string | null;
  type: 'snippet';
  language: string;
  code: string;
  description?: string;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
  userId: string;
}

export type TreeItem = Folder | Snippet;

export const SUPPORTED_LANGUAGES = [
  'javascript',
  'typescript',
  'jsx',
  'tsx',
  'html',
  'css',
  'scss',
  'json',
  'sql',
  'bash',
  'markdown',
  'python',
  'yaml',
] as const;

export type SupportedLanguage = typeof SUPPORTED_LANGUAGES[number];

