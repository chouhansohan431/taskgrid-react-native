import React, { useCallback, useState } from 'react';
import {
  LayoutChangeEvent,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import DraggableFlatList, {
  RenderItemParams,
  ScaleDecorator,
} from 'react-native-draggable-flatlist';

import { columnColors } from '../constants/theme';
import { useAppTheme } from '../hooks/useAppTheme';
import type { Task, TaskList } from '../types';
import EmptyState from './EmptyState';
import TaskCard from './TaskCard';

interface Props {
  list: TaskList;
  tasks: Task[];
  totalTasks: number;
  onTaskPress: (taskId: string, listId: string) => void;
  onAddTask: (listId: string, title: string) => void;
  onDeleteTask: (listId: string, taskId: string) => void;
  onToggleTask: (taskId: string) => void;
  onReorderTasks: (listId: string, from: number, to: number) => void;
  onMoveTask: (listId: string, taskId: string, taskTitle: string) => void;
  onLayoutCapture: (listId: string, event: LayoutChangeEvent) => void;
}

const ListColumn = ({
  list,
  tasks,
  totalTasks,
  onTaskPress,
  onAddTask,
  onDeleteTask,
  onToggleTask,
  onReorderTasks,
  onMoveTask,
  onLayoutCapture,
}: Props) => {
  const { colors } = useAppTheme();
  const [taskTitle, setTaskTitle] = useState('');

  const accentColor = columnColors[list.title] ?? colors.accent;

  const submitTask = useCallback(() => {
    const trimmed = taskTitle.trim();
    if (!trimmed) {
      return;
    }
    onAddTask(list.id, trimmed);
    setTaskTitle('');
  }, [list.id, onAddTask, taskTitle]);

  const renderTask = useCallback(
    ({ item, drag }: RenderItemParams<Task>) => {
      return (
        <ScaleDecorator>
          <TaskCard
            task={item}
            onPress={() => onTaskPress(item.id, list.id)}
            onDelete={() => onDeleteTask(list.id, item.id)}
            onToggleComplete={() => onToggleTask(item.id)}
            onLongPressDrag={drag}
            onMovePress={() => onMoveTask(list.id, item.id, item.title)}
          />
        </ScaleDecorator>
      );
    },
    [list.id, onDeleteTask, onMoveTask, onTaskPress, onToggleTask],
  );

  const keyExtractor = useCallback((item: Task) => item.id, []);

  return (
    <View
      onLayout={event => onLayoutCapture(list.id, event)}
      style={[styles.column, { backgroundColor: colors.surface, borderColor: colors.border }]}
    >
      {/* Colored top accent bar */}
      <View style={[styles.accentBar, { backgroundColor: accentColor }]} />

      {/* Header */}
      <View style={styles.headerRow}>
        <View style={styles.headerLeft}>
          <View style={[styles.statusDot, { backgroundColor: accentColor }]} />
          <Text style={[styles.title, { color: colors.text }]}>{list.title}</Text>
        </View>
        <View style={[styles.countBadge, { backgroundColor: accentColor + '20' }]}>
          <Text style={[styles.countText, { color: accentColor }]}>{totalTasks}</Text>
        </View>
      </View>

      {/* Add task input */}
      <View style={[styles.createRow, { borderColor: colors.border, backgroundColor: colors.background }]}>
        <TextInput
          value={taskTitle}
          onChangeText={setTaskTitle}
          placeholder="+ Add task…"
          placeholderTextColor={colors.textMuted}
          style={[styles.input, { color: colors.text }]}
          onSubmitEditing={submitTask}
        />
        {taskTitle.trim().length > 0 && (
          <Pressable style={[styles.addBtn, { backgroundColor: accentColor }]} onPress={submitTask}>
            <Text style={styles.addLabel}>Add</Text>
          </Pressable>
        )}
      </View>

      {/* Task list */}
      <DraggableFlatList
        data={tasks}
        keyExtractor={keyExtractor}
        renderItem={renderTask}
        contentContainerStyle={styles.listContent}
        activationDistance={14}
        onDragEnd={({ from, to }) => {
          if (from !== to) {
            onReorderTasks(list.id, from, to);
          }
        }}
        ListEmptyComponent={
          <EmptyState
            title="No tasks yet"
            description="Add a task above or drag one here."
          />
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  column: {
    width: 280,
    borderWidth: 1,
    borderRadius: 14,
    marginRight: 12,
    overflow: 'hidden',
    maxHeight: '100%',
  },
  accentBar: {
    height: 4,
    width: '100%',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 6,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  title: {
    fontSize: 15,
    fontWeight: '800',
  },
  countBadge: {
    minWidth: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  countText: {
    fontSize: 12,
    fontWeight: '800',
  },
  createRow: {
    borderWidth: 1,
    borderRadius: 10,
    marginHorizontal: 10,
    marginBottom: 8,
    padding: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  input: {
    flex: 1,
    fontSize: 12,
    paddingVertical: 4,
    paddingHorizontal: 4,
  },
  addBtn: {
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  addLabel: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 11,
  },
  listContent: {
    paddingHorizontal: 10,
    paddingBottom: 14,
  },
});

export default React.memo(ListColumn);
