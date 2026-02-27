import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useAppTheme } from '../hooks/useAppTheme';

interface Props {
  title: string;
  description: string;
}

const EmptyState = ({ title, description }: Props) => {
  const { colors } = useAppTheme();

  return (
    <View style={[styles.container, { borderColor: colors.border, backgroundColor: colors.surface }]}>
      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      <Text style={[styles.description, { color: colors.textMuted }]}>{description}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  title: {
    fontWeight: '700',
    fontSize: 14,
  },
  description: {
    marginTop: 6,
    fontSize: 12,
    textAlign: 'center',
  },
});

export default React.memo(EmptyState);
