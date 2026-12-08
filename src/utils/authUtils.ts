import { CustomerProfile } from '../types';

/**
 * E-mail de administrador usado APENAS no modo demonstração (quando o Supabase não está configurado).
 * Com o Supabase ativo, o papel de admin vem somente da coluna `role` do banco (protegida por RLS),
 * nunca de uma lista no código nem do navegador.
 */
export const DEMO_ADMIN_EMAIL = 'admin@doceaurora.example';
export const AUTHORIZED_ADMIN_EMAILS: string[] = [DEMO_ADMIN_EMAIL];

/**
 * Masks an email address to protect user privacy from shoulder surfing, scraping, and screen recording.
 * Example: 'maria.souza@exemplo.com' -> 'ma*****za@exemplo.com'
 */
export function maskEmail(email?: string | null): string {
  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return '••••••••@••••.com';
  }

  const [username, domain] = email.trim().split('@');
  if (!username || !domain) {
    return '••••••••@••••.com';
  }

  if (username.length <= 3) {
    return `${username[0]}***@${domain}`;
  }

  const firstTwo = username.slice(0, 2);
  const lastTwo = username.slice(-2);
  return `${firstTwo}*****${lastTwo}@${domain}`;
}

/**
 * Masks a phone number for privacy.
 * Example: '(11) 98765-4321' -> '(11) 9****-**21'
 */
export function maskPhone(phone?: string | null): string {
  if (!phone || typeof phone !== 'string') {
    return '•• •••••-••••';
  }

  const clean = phone.trim();
  if (clean.length < 8) {
    return '•• •••••-••••';
  }

  return clean.replace(/(\d{2})(\d{4,5})(\d{4})/, '($1) 9****-**$3');
}

/**
 * Checks if a given profile or email qualifies for Administrator privileges.
 */
export function checkIsAdmin(customer?: CustomerProfile | null, isLoggedIn: boolean = false): boolean {
  if (!customer || !isLoggedIn) {
    return false;
  }

  // 1. Explicit role set to admin in database profile
  if (customer.role === 'admin') {
    return true;
  }

  return false;
}
