export type Priority = 'low' | 'medium' | 'high';

export type ThemeMode = 'system' | 'light' | 'dark';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  dueDate: string | null;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TaskList {
  id: string;
  title: string;
  taskIds: string[];
  createdAt: string;
  updatedAt: string;
}

export interface BoardState {
  listsById: Record<string, TaskList>;
  tasksById: Record<string, Task>;
  listOrder: string[];
  searchQuery: string;
  priorityFilter: Priority | 'all';
}

export interface SettingsState {
  themeMode: ThemeMode;
}

export interface RootPersistedState {
  board: BoardState;
  settings: SettingsState;
}
