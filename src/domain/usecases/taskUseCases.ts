import { Task, TaskInput } from '../entities/Task';
import { TaskRepository } from '../repositories/TaskRepository';

function validate(input: TaskInput): TaskInput {
  const title = input.title.trim();
  if (!title) throw new Error('Give the task a title.');
  if (title.length > 100) throw new Error('Title must be 100 characters or fewer.');
  return { ...input, title, description: input.description.trim() };
}

export const makeTaskUseCases = (repo: TaskRepository) => ({
  watch: repo.watchTasks.bind(repo),
  create: (uid: string, input: TaskInput) => repo.create(uid, validate(input)),
  update: (uid: string, id: string, input: TaskInput) => repo.update(uid, id, validate(input)),
  setCompleted: (uid: string, id: string, completed: boolean) => repo.setCompleted(uid, id, completed),
  remove: (uid: string, id: string) => repo.remove(uid, id),
});

export type TaskUseCases = ReturnType<typeof makeTaskUseCases>;

// ---- Filtering (pure function, easy to unit test) ----
export type StatusFilter = 'all' | 'incomplete' | 'completed';
export type PriorityFilter = 'all' | Task['priority'];
export interface TaskFilters {
  status: StatusFilter;
  priority: PriorityFilter;
}

export function filterAndSortTasks(tasks: Task[], f: TaskFilters): Task[] {
  return tasks
    .filter((t) => f.status === 'all' || (f.status === 'completed' ? t.completed : !t.completed))
    .filter((t) => f.priority === 'all' || t.priority === f.priority)
    .sort((a, b) => a.dueDate - b.dueDate); // earliest due date first
}
