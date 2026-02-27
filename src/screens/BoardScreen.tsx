import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useCallback, useMemo, useState } from 'react';
import {
  LayoutChangeEvent,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';

import EmptyState from '../components/EmptyState';
import ListColumn from '../components/ListColumn';
import MoveTaskModal from '../components/MoveTaskModal';
import PriorityFilter from '../components/PriorityFilter';
import SearchBar from '../components/SearchBar';
import { useAppDispatch, useAppSelector } from '../hooks/useAppStore';
import { useAppTheme } from '../hooks/useAppTheme';
import {
  addTask,
  deleteTask,
  moveTaskBetweenLists,
  reorderTasksInList,
  setPriorityFilter,
  setSearchQuery,
  toggleTaskCompleted,
} from '../store/slices/boardSlice';
import type { RootStackParamList } from '../navigation/types';
import type { Priority, Task } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Board'>;

interface MoveState {
  sourceListId: string;
  taskId: string;
  taskTitle: string;
}

const BoardScreen = ({ navigation }: Props) => {
  const dispatch = useAppDispatch();
  const { colors } = useAppTheme();

  const boardState = useAppSelector(state => state.board);
  const lists = useMemo(
    () => boardState.listOrder.map(listId => boardState.listsById[listId]).filter(Boolean),
    [boardState.listOrder, boardState.listsById],
  );

  const filteredTasksByList = useMemo(() => {
    const query = boardState.searchQuery.toLowerCase().trim();
    const priority = boardState.priorityFilter;
    const map: Record<string, Task[]> = {};

    for (const listId of boardState.listOrder) {
      const list = boardState.listsById[listId];
      if (!list) {
        continue;
      }

      map[listId] = list.taskIds
        .map(taskId => boardState.tasksById[taskId])
        .filter((task): task is Task => Boolean(task))
        .filter(task => {
          const queryMatch =
            !query ||
            task.title.toLowerCase().includes(query) ||
            task.description.toLowerCase().includes(query);
          const priorityMatch = priority === 'all' || task.priority === priority;
          return queryMatch && priorityMatch;
        });
    }

    return map;
  }, [boardState.listOrder, boardState.listsById, boardState.priorityFilter, boardState.searchQuery, boardState.tasksById]);

  const [moveState, setMoveState] = useState<MoveState | null>(null);

  const openTask = useCallback(
    (taskId: string, listId: string) => {
      navigation.navigate('TaskDetails', { taskId, listId });
    },
    [navigation],
  );

  const onColumnLayout = useCallback((_listId: string, _event: LayoutChangeEvent) => {
    // Column layouts tracked if needed in future
  }, []);

  const onMoveTask = useCallback((listId: string, taskId: string, taskTitle: string) => {
    setMoveState({ sourceListId: listId, taskId, taskTitle });
  }, []);

  const onConfirmMove = useCallback(
    (destinationListId: string) => {
      if (!moveState) {
        return;
      }

      const sourceTaskIds = boardState.listsById[moveState.sourceListId]?.taskIds ?? [];
      const destinationTaskIds = boardState.listsById[destinationListId]?.taskIds ?? [];
      const from = sourceTaskIds.indexOf(moveState.taskId);

      if (from >= 0 && moveState.sourceListId !== destinationListId) {
        dispatch(
          moveTaskBetweenLists({
            sourceListId: moveState.sourceListId,
            destinationListId,
            from,
            to: destinationTaskIds.length,
          }),
        );
      }

      setMoveState(null);
    },
    [boardState.listsById, dispatch, moveState],
  );

  const hasVisibleTasks = useMemo(
    () => Object.values(filteredTasksByList).some(tasks => tasks.length > 0),
    [filteredTasksByList],
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Search + Filter */}
      <View style={styles.headerRow}>
        <View style={styles.searchWrap}>
          <SearchBar
            value={boardState.searchQuery}
            onChangeText={value => dispatch(setSearchQuery(value))}
          />
        </View>
      </View>

      <PriorityFilter
        value={boardState.priorityFilter}
        onChange={value => dispatch(setPriorityFilter(value as Priority | 'all'))}
      />

      {/* No results message */}
      {!hasVisibleTasks && boardState.searchQuery ? (
        <View style={styles.emptyWrap}>
          <EmptyState
            title="No matching tasks"
            description="Try another search term or clear your priority filter."
          />
        </View>
      ) : null}

      {/* Kanban Columns — Horizontal ScrollView */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.boardContent}
      >
        {lists.map(item => (
          <ListColumn
            key={item.id}
            list={item}
            tasks={filteredTasksByList[item.id] ?? []}
            totalTasks={item.taskIds.length}
            onTaskPress={openTask}
            onAddTask={(listId, title) => dispatch(addTask({ listId, title }))}
            onDeleteTask={(listId, taskId) => dispatch(deleteTask({ listId, taskId }))}
            onToggleTask={taskId => dispatch(toggleTaskCompleted({ taskId }))}
            onReorderTasks={(listId, from, to) => dispatch(reorderTasksInList({ listId, from, to }))}
            onMoveTask={onMoveTask}
            onLayoutCapture={onColumnLayout}
          />
        ))}
      </ScrollView>

      {/* Move task modal */}
      <MoveTaskModal
        visible={moveState !== null}
        taskTitle={moveState?.taskTitle ?? ''}
        currentListId={moveState?.sourceListId ?? ''}
        lists={lists}
        onMove={onConfirmMove}
        onClose={() => setMoveState(null)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 12,
    paddingTop: 8,
  },
  headerRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  searchWrap: {
    flex: 1,
  },
  boardContent: {
    marginTop: 12,
    paddingBottom: 26,
    paddingRight: 12,
  },
  emptyWrap: {
    marginTop: 12,
  },
});

export default BoardScreen;
