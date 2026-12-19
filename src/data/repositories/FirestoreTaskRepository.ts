import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
} from 'firebase/firestore';
import { db } from '../../core/firebase';
import { Task, TaskInput } from '../../domain/entities/Task';
import { TaskRepository } from '../../domain/repositories/TaskRepository';

// Data lives at: users/{uid}/tasks/{taskId}
const tasksOf = (uid: string) => collection(db, 'users', uid, 'tasks');

export class FirestoreTaskRepository implements TaskRepository {
  watchTasks(uid: string, onData: (tasks: Task[]) => void, onError: (m: string) => void) {
    const q = query(tasksOf(uid), orderBy('dueDate', 'asc'));
    return onSnapshot(
      q,
      (snap) =>
        onData(
          snap.docs.map((d) => {
            const x = d.data();
            return {
              id: d.id,
              title: x.title ?? '',
              description: x.description ?? '',
              dueDate: x.dueDate ?? 0,
              priority: x.priority ?? 'medium',
              completed: !!x.completed,
              createdAt: x.createdAt ?? 0,
            } as Task;
          }),
        ),
      (err) => onError(err.message),
    );
  }

  async create(uid: string, input: TaskInput) {
    await addDoc(tasksOf(uid), { ...input, completed: false, createdAt: Date.now() });
  }

  async update(uid: string, id: string, input: TaskInput) {
    await updateDoc(doc(db, 'users', uid, 'tasks', id), { ...input });
  }

  async setCompleted(uid: string, id: string, completed: boolean) {
    await updateDoc(doc(db, 'users', uid, 'tasks', id), { completed });
  }

  async remove(uid: string, id: string) {
    await deleteDoc(doc(db, 'users', uid, 'tasks', id));
  }
}
