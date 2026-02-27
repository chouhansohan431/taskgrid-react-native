import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { priorityColors } from '../constants/theme';
import { useAppTheme } from '../hooks/useAppTheme';
import type { Priority } from '../types';

interface Props {
  value: Priority | 'all';
  onChange: (value: Priority | 'all') => void;
}

const OPTIONS: Array<Priority | 'all'> = ['all', 'low', 'medium', 'high'];

const PriorityFilter = ({ value, onChange }: Props) => {
  const { colors } = useAppTheme();

  return (
    <View style={styles.container}>
      {OPTIONS.map(option => {
        const selected = option === value;
        const color = option === 'all' ? colors.accent : priorityColors[option];

        return (
          <Pressable
            key={option}
            onPress={() => onChange(option)}
            style={[
              styles.chip,
              {
                borderColor: selected ? color : colors.border,
                backgroundColor: selected ? `${color}22` : colors.surface,
              },
            ]}
          >
            <Text style={[styles.label, { color: selected ? color : colors.textMuted }]}>
              {option === 'all' ? 'All' : option}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 10,
  },
  chip: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
});

export default React.memo(PriorityFilter);
