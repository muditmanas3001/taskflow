export const formatDate = (ms: number) =>
  new Date(ms).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });

export const startOfToday = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};

export const isOverdue = (dueDate: number, completed: boolean) => !completed && dueDate < startOfToday();

/** "Today", "Tomorrow", "Yesterday", otherwise the date. */
export const formatDue = (ms: number) => {
  const d = new Date(ms);
  d.setHours(0, 0, 0, 0);
  const diff = Math.round((d.getTime() - startOfToday()) / 86400000);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Tomorrow';
  if (diff === -1) return 'Yesterday';
  return formatDate(ms);
};

export const greeting = () => {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
};
