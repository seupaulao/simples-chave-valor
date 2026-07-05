import { Preferences } from '@capacitor/preferences';

const PASSWORD_HASH_KEY = 'password_hash';

export async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function setPassword(password: string): Promise<void> {
  const hash = await hashPassword(password);
  await Preferences.set({ key: PASSWORD_HASH_KEY, value: hash });
}

export async function getPasswordHash(): Promise<string | null> {
  const { value } = await Preferences.get({ key: PASSWORD_HASH_KEY });
  return value;
}

export async function verifyPassword(password: string): Promise<boolean> {
  const storedHash = await getPasswordHash();
  if (!storedHash) return false;
  const inputHash = await hashPassword(password);
  return inputHash === storedHash;
}

export async function isFirstTime(): Promise<boolean> {
  const hash = await getPasswordHash();
  return hash === null;
}
