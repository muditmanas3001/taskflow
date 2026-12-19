import { User } from '../entities/User';

export type Unsubscribe = () => void;

export interface AuthRepository {
  onAuthChange(callback: (user: User | null) => void): Unsubscribe;
  register(name: string, email: string, password: string): Promise<void>;
  login(email: string, password: string): Promise<void>;
  logout(): Promise<void>;
}
