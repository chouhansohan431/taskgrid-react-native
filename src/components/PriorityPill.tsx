import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { priorityColors } from '../constants/theme';
import type { Priority } from '../types';

interface Props {
  priority: Priority;
}

const PriorityPill = ({ priority }: Props) => (
  <View style={[styles.pill, { backgroundColor: `${priorityColors[priority]}20` }]}> 
    <View style={[styles.dot, { backgroundColor: priorityColors[priority] }]} />
    <Text style={[styles.text, { color: priorityColors[priority] }]}>{priority.toUpperCase()}</Text>
  </View>
);

const styles = StyleSheet.create({
  pill: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 999,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 99,
  },
  text: {
    fontSize: 10,
    fontWeight: '700',
  },
});

export default React.memo(PriorityPill);
