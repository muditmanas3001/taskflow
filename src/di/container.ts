// The only place that knows which concrete implementations are used.
import { makeAuthUseCases } from '../domain/usecases/authUseCases';
import { makeTaskUseCases } from '../domain/usecases/taskUseCases';
import { FirebaseAuthRepository } from '../data/repositories/FirebaseAuthRepository';
import { FirestoreTaskRepository } from '../data/repositories/FirestoreTaskRepository';

export const authUseCases = makeAuthUseCases(new FirebaseAuthRepository());
export const taskUseCases = makeTaskUseCases(new FirestoreTaskRepository());
