import bcrypt from 'bcryptjs';
import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import type { User } from '../utils/types';

const USERS_FILE = path.join(process.cwd(), 'data', 'users.json');

async function ensureDataDir() {
  const dataDir = path.join(process.cwd(), 'data');
  try {
    await fs.access(dataDir);
  } catch {
    await fs.mkdir(dataDir, { recursive: true });
  }
}

async function readUsers(): Promise<User[]> {
  await ensureDataDir();
  
  try {
    const data = await fs.readFile(USERS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

async function writeUsers(users: User[]): Promise<void> {
  await ensureDataDir();
  await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2));
}

export async function createUser(email: string, password: string): Promise<User> {
  const users = await readUsers();
  
  // Check if user exists
  const exists = users.find(u => u.email === email);
  if (exists) {
    throw new Error('User already exists');
  }

  const passwordHash = await bcrypt.hash(password, 10);
  
  const user: User = {
    id: crypto.randomUUID(),
    email,
    passwordHash,
    createdAt: new Date(),
  };

  users.push(user);
  await writeUsers(users);

  return user;
}

export async function verifyUser(email: string, password: string): Promise<User | null> {
  const users = await readUsers();
  const user = users.find(u => u.email === email);

  if (!user) {
    return null;
  }

  const isValid = await bcrypt.compare(password, user.passwordHash);
  return isValid ? user : null;
}

export async function getUserById(id: string): Promise<User | null> {
  const users = await readUsers();
  return users.find(u => u.id === id) || null;
}

export async function getUserByEmail(email: string): Promise<User | null> {
  const users = await readUsers();
  return users.find(u => u.email === email) || null;
}



