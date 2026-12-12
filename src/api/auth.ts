import { api, clearSession, setSession } from './client';
import type { UserRole } from '../types';

export interface AuthUser {
  id: string;
  email: string;
  full_name: string;
  role: UserRole | string;
  organization_id?: string | null;
  organization_name?: string | null;
  seeker_signup_type?: string | null;
}

export interface TokenResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  role: string;
  user: AuthUser;
}

export async function login(email: string, password: string, role: string) {
  const data = await api.post<TokenResponse>(
    '/auth/login',
    { email, password, role },
    false,
  );
  setSession(data.access_token, data.refresh_token, data.user);
  return data;
}

export async function register(payload: {
  email: string;
  password: string;
  full_name: string;
  role: string;
  company_name?: string;
  seeker_signup_type?: string;
}) {
  const data = await api.post<TokenResponse>('/auth/register', payload, false);
  setSession(data.access_token, data.refresh_token, data.user);
  return data;
}

export async function me() {
  return api.get<AuthUser>('/auth/me');
}

export async function forgotPassword(email: string) {
  return api.post<{ message: string; detail?: unknown }>('/auth/forgot-password', { email }, false);
}

export async function linkedInStub(role: string) {
  const data = await api.post<TokenResponse>(
    `/auth/oauth/linkedin/callback?code=stub&role=${encodeURIComponent(role)}`,
    undefined,
    false,
  );
  setSession(data.access_token, data.refresh_token, data.user);
  return data;
}

export function logout() {
  clearSession();
}
