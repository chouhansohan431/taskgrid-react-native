import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { SettingsState, ThemeMode } from '../../types';

const initialState: SettingsState = {
  themeMode: 'system',
};

export const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    hydrateSettingsState: (_state, action: PayloadAction<SettingsState>) =>
      action.payload,
    setThemeMode(state, action: PayloadAction<ThemeMode>) {
      state.themeMode = action.payload;
    },
  },
});

export const { hydrateSettingsState, setThemeMode } = settingsSlice.actions;

export default settingsSlice.reducer;
