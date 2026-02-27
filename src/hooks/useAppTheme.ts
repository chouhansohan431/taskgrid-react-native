import { useMemo } from 'react';
import { useColorScheme } from 'react-native';

import { darkColors, lightColors } from '../constants/theme';
import { useAppSelector } from './useAppStore';

export const useAppTheme = () => {
  const colorScheme = useColorScheme();
  const mode = useAppSelector(state => state.settings.themeMode);

  const isDark = mode === 'dark' || (mode === 'system' && colorScheme === 'dark');

  return useMemo(
    () => ({
      isDark,
      colors: isDark ? darkColors : lightColors,
    }),
    [isDark],
  );
};
