import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useAppTheme } from '../hooks/useAppTheme';
import type { Task } from '../types';
import { formatDateLabel } from '../utils/date';
import PriorityPill from './PriorityPill';

interface Props {
  task: Task;
  onPress: () => void;
  onDelete: () => void;
  onToggleComplete: () => void;
  onLongPressDrag: () => void;
  onMovePress: () => void;
}

const TaskCard = ({
  task,
  onPress,
  onDelete,
  onToggleComplete,
  onLongPressDrag,
  onMovePress,
}: Props) => {
  const { colors } = useAppTheme();

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPressDrag}
      delayLongPress={200}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: task.completed ? colors.success + '60' : colors.border,
          shadowColor: colors.shadow,
          opacity: pressed ? 0.92 : 1,
        },
      ]}
    >
      {/* Priority + Completed indicator */}
      <View style={styles.topRow}>
        <PriorityPill priority={task.priority} />
        {task.completed && (
          <View style={[styles.completedBadge, { backgroundColor: colors.success + '20' }]}>
            <Text style={[styles.completedText, { color: colors.success }]}>✓ Done</Text>
          </View>
        )}
      </View>

      {/* Title */}
      <Text
        numberOfLines={2}
        style={[
          styles.title,
          { color: colors.text },
          task.completed && { textDecorationLine: 'line-through', opacity: 0.6 },
        ]}
      >
        {task.title}
      </Text>

      {/* Description */}
      {!!task.description && (
        <Text numberOfLines={1} style={[styles.description, { color: colors.textMuted }]}>
          {task.description}
        </Text>
      )}

      {/* Date */}
      {task.dueDate && (
        <Text style={[styles.date, { color: colors.textMuted }]}>
          📅 {formatDateLabel(task.dueDate)}
        </Text>
      )}

      {/* Action Row */}
      <View style={[styles.actionRow, { borderTopColor: colors.border }]}>
        <Pressable
          onPress={onToggleComplete}
          style={[styles.actionBtn, { backgroundColor: colors.success + '15' }]}
        >
          <Text style={[styles.actionLabel, { color: colors.success }]}>
            {task.completed ? '↩ Undo' : '✓ Done'}
          </Text>
        </Pressable>
        <Pressable
          onPress={onMovePress}
          style={[styles.actionBtn, { backgroundColor: colors.accent + '15' }]}
        >
          <Text style={[styles.actionLabel, { color: colors.accent }]}>⇄ Move</Text>
        </Pressable>
        <Pressable
          onPress={onDelete}
          style={[styles.actionBtn, { backgroundColor: colors.danger + '15' }]}
        >
          <Text style={[styles.actionLabel, { color: colors.danger }]}>✕</Text>
        </Pressable>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 10,
    marginBottom: 8,
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  completedBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  completedText: {
    fontSize: 10,
    fontWeight: '700',
  },
  title: {
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 18,
  },
  description: {
    marginTop: 4,
    fontSize: 11,
    lineHeight: 15,
  },
  date: {
    marginTop: 6,
    fontSize: 10,
    fontWeight: '600',
  },
  actionRow: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    gap: 6,
  },
  actionBtn: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  actionLabel: {
    fontSize: 11,
    fontWeight: '700',
  },
});

export default React.memo(TaskCard);
