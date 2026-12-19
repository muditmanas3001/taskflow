import { Task, TaskInput } from '../entities/Task';
import { Unsubscribe } from './AuthRepository';

export interface TaskRepository {
  /** Live feed of the user's tasks, already sorted by due date (earliest first). */
  watchTasks(uid: string, onData: (tasks: Task[]) => void, onError: (message: string) => void): Unsubscribe;
  create(uid: string, input: TaskInput): Promise<void>;
  update(uid: string, id: string, input: TaskInput): Promise<void>;
  setCompleted(uid: string, id: string, completed: boolean): Promise<void>;
  remove(uid: string, id: string): Promise<void>;
}
