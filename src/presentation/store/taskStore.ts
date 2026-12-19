import { create } from 'zustand';
import { Task, TaskInput } from '../../domain/entities/Task';
import { taskUseCases } from '../../di/container';
import { TaskFilters } from '../../domain/usecases/taskUseCases';

interface TaskState {
  tasks: Task[];
  filters: TaskFilters;
  loading: boolean;
  error: string | null;
  uid: string | null;
  start: (uid: string) => void;
  stop: () => void;
  setFilters: (f: Partial<TaskFilters>) => void;
  create: (input: TaskInput) => Promise<boolean>;
  update: (id: string, input: TaskInput) => Promise<boolean>;
  toggle: (task: Task) => Promise<void>;
  remove: (id: string) => Promise<void>;
  clearError: () => void;
}

let unsubscribe: (() => void) | null = null;

export const useTaskStore = create<TaskState>((set, get) => {
  /** Runs a write; returns true on success, stores the message on failure. */
  const attempt = async (fn: (uid: string) => Promise<void>) => {
    const uid = get().uid;
    if (!uid) return false;
    try {
      set({ error: null });
      await fn(uid);
      return true;
    } catch (e: any) {
      set({ error: e?.message ?? 'Something went wrong.' });
      return false;
    }
  };

  return {
    tasks: [],
    filters: { status: 'all', priority: 'all' },
    loading: false,
    error: null,
    uid: null,

    start: (uid) => {
      unsubscribe?.();
      set({ uid, loading: true, error: null });
      unsubscribe = taskUseCases.watch(
        uid,
        (tasks) => set({ tasks, loading: false }),
        (message) => set({ error: message, loading: false }),
      );
    },
    stop: () => {
      unsubscribe?.();
      unsubscribe = null;
      set({ uid: null, tasks: [], loading: false, error: null, filters: { status: 'all', priority: 'all' } });
    },

    setFilters: (f) => set((s) => ({ filters: { ...s.filters, ...f } })),
    create: (input) => attempt((uid) => taskUseCases.create(uid, input)),
    update: (id, input) => attempt((uid) => taskUseCases.update(uid, id, input)),
    toggle: async (task) => {
      await attempt((uid) => taskUseCases.setCompleted(uid, task.id, !task.completed));
    },
    remove: async (id) => {
      await attempt((uid) => taskUseCases.remove(uid, id));
    },
    clearError: () => set({ error: null }),
  };
});
