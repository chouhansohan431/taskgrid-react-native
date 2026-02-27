import AsyncStorage from '@react-native-async-storage/async-storage';

import type { BoardState, SettingsState } from '../types';

const BOARD_KEY = '@taskgrid/board';
const SETTINGS_KEY = '@taskgrid/settings';

export const storageService = {
  async loadBoard(): Promise<BoardState | null> {
    const raw = await AsyncStorage.getItem(BOARD_KEY);
    return raw ? (JSON.parse(raw) as BoardState) : null;
  },

  async saveBoard(board: BoardState): Promise<void> {
    await AsyncStorage.setItem(BOARD_KEY, JSON.stringify(board));
  },

  async loadSettings(): Promise<SettingsState | null> {
    const raw = await AsyncStorage.getItem(SETTINGS_KEY);
    return raw ? (JSON.parse(raw) as SettingsState) : null;
  },

  async saveSettings(settings: SettingsState): Promise<void> {
    await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  },
};
