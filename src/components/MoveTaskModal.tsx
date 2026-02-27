import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { columnColors } from '../constants/theme';
import { useAppTheme } from '../hooks/useAppTheme';
import type { TaskList } from '../types';

interface Props {
    visible: boolean;
    taskTitle: string;
    currentListId: string;
    lists: TaskList[];
    onMove: (destinationListId: string) => void;
    onClose: () => void;
}

const MoveTaskModal = ({ visible, taskTitle, currentListId, lists, onMove, onClose }: Props) => {
    const { colors } = useAppTheme();

    return (
        <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
            <Pressable style={styles.backdrop} onPress={onClose}>
                <View style={[styles.sheet, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                    <Text style={[styles.title, { color: colors.text }]}>Move Task</Text>
                    <Text numberOfLines={1} style={[styles.taskName, { color: colors.textMuted }]}>
                        "{taskTitle}"
                    </Text>

                    <View style={styles.optionList}>
                        {lists.map(list => {
                            const isCurrent = list.id === currentListId;
                            const accentColor = columnColors[list.title] ?? colors.accent;

                            return (
                                <Pressable
                                    key={list.id}
                                    disabled={isCurrent}
                                    onPress={() => onMove(list.id)}
                                    style={[
                                        styles.option,
                                        {
                                            backgroundColor: isCurrent ? accentColor + '15' : colors.background,
                                            borderColor: isCurrent ? accentColor + '40' : colors.border,
                                        },
                                    ]}
                                >
                                    <View style={[styles.dot, { backgroundColor: accentColor }]} />
                                    <Text
                                        style={[
                                            styles.optionLabel,
                                            { color: isCurrent ? accentColor : colors.text },
                                        ]}
                                    >
                                        {list.title}
                                    </Text>
                                    {isCurrent && (
                                        <Text style={[styles.currentTag, { color: accentColor }]}>Current</Text>
                                    )}
                                </Pressable>
                            );
                        })}
                    </View>

                    <Pressable onPress={onClose} style={[styles.cancelBtn, { borderColor: colors.border }]}>
                        <Text style={[styles.cancelLabel, { color: colors.textMuted }]}>Cancel</Text>
                    </Pressable>
                </View>
            </Pressable>
        </Modal>
    );
};

const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    sheet: {
        width: '100%',
        maxWidth: 340,
        borderRadius: 16,
        borderWidth: 1,
        padding: 20,
    },
    title: {
        fontSize: 17,
        fontWeight: '800',
        marginBottom: 4,
    },
    taskName: {
        fontSize: 13,
        fontWeight: '500',
        marginBottom: 16,
    },
    optionList: {
        gap: 8,
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: 12,
        padding: 14,
        gap: 10,
    },
    dot: {
        width: 10,
        height: 10,
        borderRadius: 5,
    },
    optionLabel: {
        fontSize: 14,
        fontWeight: '700',
        flex: 1,
    },
    currentTag: {
        fontSize: 11,
        fontWeight: '700',
    },
    cancelBtn: {
        marginTop: 14,
        borderWidth: 1,
        borderRadius: 12,
        padding: 12,
        alignItems: 'center',
    },
    cancelLabel: {
        fontSize: 14,
        fontWeight: '700',
    },
});

export default React.memo(MoveTaskModal);
