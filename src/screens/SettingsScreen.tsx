import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppDispatch, useAppSelector } from '../hooks/useAppStore';
import { useAppTheme } from '../hooks/useAppTheme';
import { setThemeMode } from '../store/slices/settingsSlice';
import type { ThemeMode } from '../types';

const options: ThemeMode[] = ['system', 'light', 'dark'];

const SettingsScreen = () => {
  const dispatch = useAppDispatch();
  const mode = useAppSelector(state => state.settings.themeMode);
  const { colors } = useAppTheme();

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}> 
      <View style={styles.container}>
        <Text style={[styles.title, { color: colors.text }]}>Theme</Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>Pick a color mode for the app.</Text>

        {options.map(option => {
          const selected = option === mode;
          return (
            <Pressable
              key={option}
              onPress={() => dispatch(setThemeMode(option))}
              style={[
                styles.option,
                {
                  backgroundColor: selected ? `${colors.accent}22` : colors.surface,
                  borderColor: selected ? colors.accent : colors.border,
                },
              ]}
            >
              <Text style={[styles.optionLabel, { color: selected ? colors.accent : colors.text }]}> 
                {option[0].toUpperCase() + option.slice(1)}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  container: {
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
  },
  subtitle: {
    marginTop: 6,
    marginBottom: 16,
    fontSize: 13,
  },
  option: {
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  optionLabel: {
    fontWeight: '700',
    fontSize: 15,
  },
});

export default SettingsScreen;
