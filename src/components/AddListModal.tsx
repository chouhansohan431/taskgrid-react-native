import React, { useState } from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from 'react-native';

import { useAppTheme } from '../hooks/useAppTheme';

interface Props {
  visible: boolean;
  onClose: () => void;
  onSubmit: (title: string) => void;
}

const AddListModal = ({ visible, onClose, onSubmit }: Props) => {
  const [title, setTitle] = useState('');
  const { colors } = useAppTheme();

  const submit = () => {
    const trimmed = title.trim();
    if (!trimmed) {
      return;
    }
    onSubmit(trimmed);
    setTitle('');
  };

  return (
    <Modal transparent animationType="fade" visible={visible} onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.backdrop}>
          <TouchableWithoutFeedback>
            <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}> 
              <Text style={[styles.title, { color: colors.text }]}>New List</Text>
              <TextInput
                value={title}
                onChangeText={setTitle}
                placeholder="List title"
                placeholderTextColor={colors.textMuted}
                style={[styles.input, { color: colors.text, borderColor: colors.border }]}
              />
              <View style={styles.row}>
                <Pressable style={[styles.button, { borderColor: colors.border }]} onPress={onClose}>
                  <Text style={[styles.buttonText, { color: colors.textMuted }]}>Cancel</Text>
                </Pressable>
                <Pressable style={[styles.button, { backgroundColor: colors.accent }]} onPress={submit}>
                  <Text style={styles.primaryButtonText}>Create</Text>
                </Pressable>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: '#00000066',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  row: {
    marginTop: 14,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
  },
  button: {
    minWidth: 96,
    alignItems: 'center',
    borderRadius: 10,
    borderWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  buttonText: {
    fontWeight: '600',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});

export default React.memo(AddListModal);
