import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { createId } from '../../utils/id';
import type { BoardState, Priority, Task } from '../../types';

interface AddTaskPayload {
  listId: string;
  title: string;
}

interface UpdateTaskPayload {
  taskId: string;
  changes: Partial<Pick<Task, 'title' | 'description' | 'priority' | 'dueDate' | 'completed'>>;
}

interface DeleteTaskPayload {
  listId: string;
  taskId: string;
}

interface ReorderPayload {
  from: number;
  to: number;
}

interface ReorderTasksPayload extends ReorderPayload {
  listId: string;
}

interface MoveTaskPayload {
  sourceListId: string;
  destinationListId: string;
  from: number;
  to: number;
}

const now = () => new Date().toISOString();

const seedTaskIds = {
  t1: createId('task'),
  t2: createId('task'),
  t3: createId('task'),
  t4: createId('task'),
};

const seedListIds = {
  todo: createId('list'),
  progress: createId('list'),
  review: createId('list'),
  done: createId('list'),
};

const initialState: BoardState = {
  listsById: {
    [seedListIds.todo]: {
      id: seedListIds.todo,
      title: 'Todo',
      taskIds: [seedTaskIds.t1, seedTaskIds.t2],
      createdAt: now(),
      updatedAt: now(),
    },
    [seedListIds.progress]: {
      id: seedListIds.progress,
      title: 'In Progress',
      taskIds: [seedTaskIds.t3],
      createdAt: now(),
      updatedAt: now(),
    },
    [seedListIds.review]: {
      id: seedListIds.review,
      title: 'Review',
      taskIds: [],
      createdAt: now(),
      updatedAt: now(),
    },
    [seedListIds.done]: {
      id: seedListIds.done,
      title: 'Done',
      taskIds: [seedTaskIds.t4],
      createdAt: now(),
      updatedAt: now(),
    },
  },
  tasksById: {
    [seedTaskIds.t1]: {
      id: seedTaskIds.t1,
      title: 'Prepare onboarding deck',
      description: 'Collect project context and setup slides for kickoff.',
      priority: 'high',
      dueDate: now(),
      completed: false,
      createdAt: now(),
      updatedAt: now(),
    },
    [seedTaskIds.t2]: {
      id: seedTaskIds.t2,
      title: 'Audit open bugs',
      description: 'Prioritize defects for sprint planning.',
      priority: 'medium',
      dueDate: null,
      completed: false,
      createdAt: now(),
      updatedAt: now(),
    },
    [seedTaskIds.t3]: {
      id: seedTaskIds.t3,
      title: 'Build offline persistence',
      description: 'Persist board state using AsyncStorage.',
      priority: 'high',
      dueDate: null,
      completed: false,
      createdAt: now(),
      updatedAt: now(),
    },
    [seedTaskIds.t4]: {
      id: seedTaskIds.t4,
      title: 'Wire dark mode',
      description: 'Enable theme switching in settings.',
      priority: 'low',
      dueDate: null,
      completed: true,
      createdAt: now(),
      updatedAt: now(),
    },
  },
  listOrder: [seedListIds.todo, seedListIds.progress, seedListIds.review, seedListIds.done],
  searchQuery: '',
  priorityFilter: 'all',
};

const arrayMove = <T>(arr: T[], from: number, to: number): T[] => {
  const copy = [...arr];
  const [item] = copy.splice(from, 1);
  copy.splice(to, 0, item);
  return copy;
};

export const boardSlice = createSlice({
  name: 'board',
  initialState,
  reducers: {
    hydrateBoardState: (_state, action: PayloadAction<BoardState>) => action.payload,

    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },

    setPriorityFilter(state, action: PayloadAction<Priority | 'all'>) {
      state.priorityFilter = action.payload;
    },

    addList(state, action: PayloadAction<{ title: string }>) {
      const id = createId('list');
      state.listsById[id] = {
        id,
        title: action.payload.title.trim(),
        taskIds: [],
        createdAt: now(),
        updatedAt: now(),
      };
      state.listOrder.push(id);
    },

    deleteList(state, action: PayloadAction<{ listId: string }>) {
      const { listId } = action.payload;
      const list = state.listsById[listId];
      if (!list) {
        return;
      }

      list.taskIds.forEach(taskId => {
        delete state.tasksById[taskId];
      });
      delete state.listsById[listId];
      state.listOrder = state.listOrder.filter(id => id !== listId);
    },

    reorderLists(state, action: PayloadAction<ReorderPayload>) {
      const { from, to } = action.payload;
      state.listOrder = arrayMove(state.listOrder, from, to);
    },

    addTask(state, action: PayloadAction<AddTaskPayload>) {
      const { listId, title } = action.payload;
      const list = state.listsById[listId];
      if (!list) {
        return;
      }

      const id = createId('task');
      state.tasksById[id] = {
        id,
        title: title.trim(),
        description: '',
        priority: 'medium',
        dueDate: null,
        completed: false,
        createdAt: now(),
        updatedAt: now(),
      };
      list.taskIds.unshift(id);
      list.updatedAt = now();
    },

    updateTask(state, action: PayloadAction<UpdateTaskPayload>) {
      const { taskId, changes } = action.payload;
      const task = state.tasksById[taskId];
      if (!task) {
        return;
      }

      state.tasksById[taskId] = {
        ...task,
        ...changes,
        updatedAt: now(),
      };
    },

    deleteTask(state, action: PayloadAction<DeleteTaskPayload>) {
      const { listId, taskId } = action.payload;
      const list = state.listsById[listId];
      if (!list) {
        return;
      }
      list.taskIds = list.taskIds.filter(id => id !== taskId);
      list.updatedAt = now();
      delete state.tasksById[taskId];
    },

    reorderTasksInList(state, action: PayloadAction<ReorderTasksPayload>) {
      const { listId, from, to } = action.payload;
      const list = state.listsById[listId];
      if (!list) {
        return;
      }
      list.taskIds = arrayMove(list.taskIds, from, to);
      list.updatedAt = now();
    },

    moveTaskBetweenLists(state, action: PayloadAction<MoveTaskPayload>) {
      const { sourceListId, destinationListId, from, to } = action.payload;
      const sourceList = state.listsById[sourceListId];
      const destinationList = state.listsById[destinationListId];
      if (!sourceList || !destinationList) {
        return;
      }

      const [taskId] = sourceList.taskIds.splice(from, 1);
      if (!taskId) {
        return;
      }

      const clamped = Math.max(0, Math.min(to, destinationList.taskIds.length));
      destinationList.taskIds.splice(clamped, 0, taskId);
      sourceList.updatedAt = now();
      destinationList.updatedAt = now();
    },

    toggleTaskCompleted(state, action: PayloadAction<{ taskId: string }>) {
      const task = state.tasksById[action.payload.taskId];
      if (!task) {
        return;
      }
      task.completed = !task.completed;
      task.updatedAt = now();
    },
  },
});

export const {
  hydrateBoardState,
  setSearchQuery,
  setPriorityFilter,
  addList,
  deleteList,
  reorderLists,
  addTask,
  updateTask,
  deleteTask,
  reorderTasksInList,
  moveTaskBetweenLists,
  toggleTaskCompleted,
} = boardSlice.actions;

export default boardSlice.reducer;
