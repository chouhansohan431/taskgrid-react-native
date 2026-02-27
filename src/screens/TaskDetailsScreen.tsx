import DateTimePicker, { type DateTimePickerEvent } from '@react-native-community/datetimepicker';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import PriorityPill from '../components/PriorityPill';
import { priorityColors } from '../constants/theme';
import { useAppDispatch, useAppSelector } from '../hooks/useAppStore';
import { useAppTheme } from '../hooks/useAppTheme';
import { deleteTask, updateTask } from '../store/slices/boardSlice';
import type { RootStackParamList } from '../navigation/types';
import type { Priority } from '../types';
import { formatDateLabel } from '../utils/date';

type Props = NativeStackScreenProps<RootStackParamList, 'TaskDetails'>;

const priorities: Priority[] = ['low', 'medium', 'high'];

const TaskDetailsScreen = ({ navigation, route }: Props) => {
  const { taskId, listId } = route.params;
  const dispatch = useAppDispatch();
  const { colors } = useAppTheme();
  const task = useAppSelector(state => state.board.tasksById[taskId]);

  const [showPicker, setShowPicker] = useState(false);

  const [title, setTitle] = useState(task?.title ?? '');
  const [description, setDescription] = useState(task?.description ?? '');
  const [priority, setPriority] = useState<Priority>(task?.priority ?? 'medium');
  const [dueDate, setDueDate] = useState<string | null>(task?.dueDate ?? null);
  const [completed, setCompleted] = useState(task?.completed ?? false);

  const pickerDate = useMemo(() => (dueDate ? new Date(dueDate) : new Date()), [dueDate]);

  if (!task) {
    return (
      <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
        <View style={styles.center}>
          <Text style={{ color: colors.text }}>Task not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  const save = () => {
    if (!title.trim()) {
      return;
    }

    dispatch(
      updateTask({
        taskId,
        changes: {
          title: title.trim(),
          description: description.trim(),
          priority,
          dueDate,
          completed,
        },
      }),
    );

    navigation.goBack();
  };

  const onDateChange = (event: DateTimePickerEvent, date?: Date) => {
    setShowPicker(false);
    if (event.type === 'set' && date) {
      setDueDate(date.toISOString());
    }
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.label, { color: colors.textMuted }]}>Title</Text>
        <TextInput
          value={title}
          onChangeText={setTitle}
          style={[styles.input, { backgroundColor: colors.surface, borderColor: colors.border, color: colors.text }]}
        />

        <Text style={[styles.label, { color: colors.textMuted }]}>Description</Text>
        <TextInput
          value={description}
          onChangeText={setDescription}
          multiline
          style={[
            styles.input,
            styles.textArea,
            { backgroundColor: colors.surface, borderColor: colors.border, color: colors.text },
          ]}
        />

        <Text style={[styles.label, { color: colors.textMuted }]}>Priority</Text>
        <View style={styles.priorityRow}>
          {priorities.map(item => {
            const selected = item === priority;
            return (
              <Pressable
                key={item}
                onPress={() => setPriority(item)}
                style={[
                  styles.priorityOption,
                  {
                    borderColor: selected ? priorityColors[item] : colors.border,
                    backgroundColor: selected ? `${priorityColors[item]}1F` : colors.surface,
                  },
                ]}
              >
                <PriorityPill priority={item} />
              </Pressable>
            );
          })}
        </View>

        <Text style={[styles.label, { color: colors.textMuted }]}>Due date</Text>
        <View style={styles.dateRow}>
          <Pressable
            style={[styles.dateButton, { borderColor: colors.border, backgroundColor: colors.surface }]}
            onPress={() => setShowPicker(true)}
          >
            <Text style={{ color: colors.text }}>{formatDateLabel(dueDate)}</Text>
          </Pressable>
          <Pressable style={[styles.clearButton, { borderColor: colors.border }]} onPress={() => setDueDate(null)}>
            <Text style={{ color: colors.textMuted }}>Clear</Text>
          </Pressable>
        </View>

        {showPicker ? (
          <DateTimePicker value={pickerDate} mode="date" display="default" onChange={onDateChange} />
        ) : null}

        <View style={[styles.completeRow, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.completeLabel, { color: colors.text }]}>Mark complete</Text>
          <Switch value={completed} onValueChange={setCompleted} />
        </View>

        <View style={styles.buttonRow}>
          <Pressable
            style={[styles.deleteButton, { borderColor: colors.danger }]}
            onPress={() => {
              dispatch(deleteTask({ listId, taskId }));
              navigation.goBack();
            }}
          >
            <Text style={[styles.deleteLabel, { color: colors.danger }]}>Delete</Text>
          </Pressable>
          <Pressable style={[styles.saveButton, { backgroundColor: colors.accent }]} onPress={save}>
            <Text style={styles.saveLabel}>Save</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  content: {
    padding: 16,
    gap: 8,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
  },
  textArea: {
    minHeight: 110,
    textAlignVertical: 'top',
  },
  priorityRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  priorityOption: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 8,
  },
  dateRow: {
    flexDirection: 'row',
    gap: 8,
  },
  dateButton: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  clearButton: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  completeRow: {
    marginTop: 8,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  completeLabel: {
    fontWeight: '600',
  },
  buttonRow: {
    marginTop: 16,
    flexDirection: 'row',
    gap: 8,
  },
  deleteButton: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 12,
    alignItems: 'center',
    paddingVertical: 12,
  },
  deleteLabel: {
    fontWeight: '700',
  },
  saveButton: {
    flex: 1,
    borderRadius: 12,
    alignItems: 'center',
    paddingVertical: 12,
  },
  saveLabel: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});

export default TaskDetailsScreen;
