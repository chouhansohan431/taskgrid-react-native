import React from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { useAppTheme } from '../hooks/useAppTheme';

interface Props {
  value: string;
  onChangeText: (value: string) => void;
}

const SearchBar = ({ value, onChangeText }: Props) => {
  const { colors } = useAppTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="Search title or description"
        placeholderTextColor={colors.textMuted}
        style={[styles.input, { color: colors.text }]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 44,
    justifyContent: 'center',
  },
  input: {
    fontSize: 14,
    fontWeight: '500',
  },
});

export default React.memo(SearchBar);
