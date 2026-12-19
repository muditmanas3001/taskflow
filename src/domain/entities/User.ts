export interface User {
  uid: string;
  email: string;
  name: string;
}

/** Fallback for accounts created before names were collected: "ravi@x.com" -> "Ravi". */
export function nameFromEmail(email: string | null | undefined): string {
  const part = (email ?? '').split('@')[0];
  return part ? part.charAt(0).toUpperCase() + part.slice(1) : 'there';
}
