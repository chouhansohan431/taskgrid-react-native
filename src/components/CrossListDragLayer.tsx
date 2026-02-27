import React, { useMemo } from 'react';
import { StyleSheet, Text } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import { useAppTheme } from '../hooks/useAppTheme';

interface Props {
  taskTitle: string;
  startX: number;
  startY: number;
  onDrop: (x: number, y: number) => void;
}

const CrossListDragLayer = ({ taskTitle, startX, startY, onDrop }: Props) => {
  const { colors } = useAppTheme();
  const x = useSharedValue(startX);
  const y = useSharedValue(startY);

  const pan = useMemo(
    () =>
      Gesture.Pan()
        .onUpdate(event => {
          x.value = event.absoluteX - 120;
          y.value = event.absoluteY - 35;
        })
        .onEnd(event => {
          x.value = withSpring(event.absoluteX - 120);
          y.value = withSpring(event.absoluteY - 35);
          runOnJS(onDrop)(event.absoluteX, event.absoluteY);
        }),
    [onDrop, x, y],
  );

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: x.value }, { translateY: y.value }],
  }));

  return (
    <GestureDetector gesture={pan}>
      <Animated.View
        style={[
          styles.ghost,
          { backgroundColor: colors.card, borderColor: colors.accent, shadowColor: colors.shadow },
          animatedStyle,
        ]}
      >
        <Text numberOfLines={1} style={[styles.title, { color: colors.text }]}>
          {taskTitle}
        </Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>Drop into another list</Text>
      </Animated.View>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  ghost: {
    position: 'absolute',
    width: 240,
    borderWidth: 2,
    borderRadius: 14,
    padding: 12,
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 10,
    zIndex: 50,
  },
  title: {
    fontWeight: '700',
    fontSize: 14,
  },
  subtitle: {
    marginTop: 4,
    fontSize: 11,
  },
});

export default React.memo(CrossListDragLayer);
