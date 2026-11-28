import 'server-only';
import bcrypt from 'bcryptjs';
import { randomUUID, randomBytes } from 'node:crypto';

const BCRYPT_COST = 12;
const DUMMY_HASH = '$2a$12$e80yqV0y80yqV0y80yqV0e80yqV0y80yqV0y80yqV0y80yqV0y80y';

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, BCRYPT_COST);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function dummyVerifyPassword(password: string): Promise<boolean> {
  return bcrypt.compare(password, DUMMY_HASH);
}

export function generateUUID(): string {
  return randomUUID();
}

export function generateToken(byteLength: number = 32): string {
  return randomBytes(byteLength).toString('hex');
}

