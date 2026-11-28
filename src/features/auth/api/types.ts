import type { Role } from '@/lib/auth/role-prefix';
import type { UserSession } from '@/lib/auth/session';

export interface LoginCredentials {
  identifier: string; // NIM, NIP, atau Email UNJ
  password: string;
  rememberMe?: boolean;
}

export interface AuthResponse {
  success: boolean;
  user?: UserSession;
  redirectUrl?: string;
  message?: string;
}

export interface DemoAccount {
  role: Role;
  roleLabel: string;
  badge: string;
  identifier: string;
  password: string;
  name: string;
  email: string;
  unit: string;
  description: string;
  icon: 'user' | 'tools' | 'briefcase' | 'shieldCheck';
}

