import { createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit';

import { storageService } from '../../services/storage';
import {
  addList,
  addTask,
  deleteList,
  deleteTask,
  moveTaskBetweenLists,
  reorderLists,
  reorderTasksInList,
  setPriorityFilter,
  setSearchQuery,
  toggleTaskCompleted,
  updateTask,
} from '../slices/boardSlice';
import { setThemeMode } from '../slices/settingsSlice';
import type { RootState } from '../index';

export const persistenceMiddleware = createListenerMiddleware();

persistenceMiddleware.startListening({
  matcher: isAnyOf(
    addList,
    addTask,
    deleteList,
    deleteTask,
    moveTaskBetweenLists,
    reorderLists,
    reorderTasksInList,
    setPriorityFilter,
    setSearchQuery,
    toggleTaskCompleted,
    updateTask,
  ),
  effect: async (_action, api) => {
    const state = api.getState() as RootState;
    await storageService.saveBoard(state.board);
  },
});

persistenceMiddleware.startListening({
  actionCreator: setThemeMode,
  effect: async (_action, api) => {
    const state = api.getState() as RootState;
    await storageService.saveSettings(state.settings);
  },
});
