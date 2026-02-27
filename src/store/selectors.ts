import type { RootState } from './index';
import type { Task } from '../types';

export const selectOrderedLists = (state: RootState) =>
  state.board.listOrder
    .map(listId => state.board.listsById[listId])
    .filter(Boolean);

export const selectFilteredTasksForList = (
  state: RootState,
  listId: string,
): Task[] => {
  const list = state.board.listsById[listId];
  if (!list) {
    return [];
  }

  const query = state.board.searchQuery.toLowerCase().trim();
  const priority = state.board.priorityFilter;

  return list.taskIds
    .map(taskId => state.board.tasksById[taskId])
    .filter((task): task is Task => Boolean(task))
    .filter(task => {
      const matchesQuery =
        !query ||
        task.title.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query);
      const matchesPriority = priority === 'all' || task.priority === priority;
      return matchesQuery && matchesPriority;
    });
};
