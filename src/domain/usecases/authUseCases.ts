import { AuthRepository } from '../repositories/AuthRepository';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(email: string, password: string) {
  if (!EMAIL_RE.test(email.trim())) throw new Error('Enter a valid email address.');
  if (password.length < 6) throw new Error('Password must be at least 6 characters.');
}

export const makeAuthUseCases = (repo: AuthRepository) => ({
  watch: repo.onAuthChange.bind(repo),
  async login(email: string, password: string) {
    validate(email, password);
    await repo.login(email.trim(), password);
  },
  async register(name: string, email: string, password: string, confirm: string) {
    const cleanName = name.trim().replace(/\s+/g, ' ');
    if (!cleanName) throw new Error('Enter your name.');
    if (cleanName.length > 50) throw new Error('Name must be 50 characters or fewer.');
    validate(email, password);
    if (password !== confirm) throw new Error('Passwords do not match.');
    await repo.register(cleanName, email.trim(), password);
  },
  logout: () => repo.logout(),
});

export type AuthUseCases = ReturnType<typeof makeAuthUseCases>;
