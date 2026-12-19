export type Priority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: number; // milliseconds since epoch
  priority: Priority;
  completed: boolean;
  createdAt: number;
}

/** What the user fills in the form. */
export interface TaskInput {
  title: string;
  description: string;
  dueDate: number;
  priority: Priority;
}

export const PRIORITIES: Priority[] = ['low', 'medium', 'high'];
