import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import { User, Session } from './types';

const SALT_ROUNDS = 10;
const SESSION_DURATION_DAYS = 7;

// Storage keys
const USERS_KEY = 'auth_users';
const SESSION_KEY = 'auth_session';

// Hash password
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS);
}

// Verify password
export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

// Get all users from localStorage
export function getUsers(): User[] {
  if (typeof window === 'undefined') return [];
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
}

// Save users to localStorage
function saveUsers(users: User[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Get current session
export function getSession(): Session | null {
  if (typeof window === 'undefined') return null;
  const session = localStorage.getItem(SESSION_KEY);
  if (!session) return null;

  const parsed: Session = JSON.parse(session);
  
  // Check if session is expired
  if (new Date(parsed.expiresAt) < new Date()) {
    clearSession();
    return null;
  }

  return parsed;
}

// Save session
function saveSession(session: Session): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

// Clear session
export function clearSession(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(SESSION_KEY);
}

// Register new user
export async function register(
  username: string,
  password: string
): Promise<{ success: boolean; error?: string; user?: User }> {
  // Validation
  if (!username || username.length < 3) {
    return { success: false, error: 'Username must be at least 3 characters' };
  }

  if (!password || password.length < 8) {
    return { success: false, error: 'Password must be at least 8 characters' };
  }

  const users = getUsers();

  // Check if username already exists
  if (users.find((u) => u.username === username)) {
    return { success: false, error: 'Username already exists' };
  }

  // Create new user
  const passwordHash = await hashPassword(password);
  const newUser: User = {
    id: uuidv4(),
    username,
    passwordHash,
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  saveUsers(users);

  return { success: true, user: newUser };
}

// Login user
export async function login(
  username: string,
  password: string
): Promise<{ success: boolean; error?: string; session?: Session }> {
  const users = getUsers();
  const user = users.find((u) => u.username === username);

  if (!user) {
    return { success: false, error: 'Invalid username or password' };
  }

  const isValid = await verifyPassword(password, user.passwordHash);
  if (!isValid) {
    return { success: false, error: 'Invalid username or password' };
  }

  // Create session
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + SESSION_DURATION_DAYS);

  const session: Session = {
    userId: user.id,
    token: uuidv4(),
    expiresAt: expiresAt.toISOString(),
  };

  saveSession(session);

  return { success: true, session };
}

// Logout
export function logout(): void {
  clearSession();
}

// Get current user
export function getCurrentUser(): User | null {
  const session = getSession();
  if (!session) return null;

  const users = getUsers();
  return users.find((u) => u.id === session.userId) || null;
}

// Check if user is authenticated
export function isAuthenticated(): boolean {
  return getSession() !== null;
}

