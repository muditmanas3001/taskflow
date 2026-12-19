import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  User as FirebaseUser,
} from 'firebase/auth';
import { auth } from '../../core/firebase';
import { nameFromEmail, User } from '../../domain/entities/User';
import { AuthRepository } from '../../domain/repositories/AuthRepository';
import { friendlyAuthError } from '../authErrors';

const toUser = (u: FirebaseUser | null): User | null =>
  u ? { uid: u.uid, email: u.email ?? '', name: u.displayName?.trim() || nameFromEmail(u.email) } : null;

export class FirebaseAuthRepository implements AuthRepository {
  private listeners = new Set<(user: User | null) => void>();

  onAuthChange(callback: (user: User | null) => void) {
    this.listeners.add(callback);
    const off = onAuthStateChanged(auth, (u) => callback(toUser(u)));
    return () => {
      this.listeners.delete(callback);
      off();
    };
  }

  async register(name: string, email: string, password: string) {
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      try {
        await updateProfile(cred.user, { displayName: name });
      } catch {
        // Account exists; the name just falls back to the email prefix.
      }
      // Firebase does not announce profile changes, so push the updated user ourselves.
      const user = toUser(auth.currentUser);
      this.listeners.forEach((l) => l(user));
    } catch (e) {
      throw new Error(friendlyAuthError(e));
    }
  }

  async login(email: string, password: string) {
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (e) {
      throw new Error(friendlyAuthError(e));
    }
  }

  async logout() {
    await signOut(auth);
  }
}
