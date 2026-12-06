import { Pressable, Text, View } from 'react-native';

import {
  type DayState,
  getColorStyles,
  getDayStyles,
  getRingStyles,
  styles,
} from '@/domains/archive/components/day/day.styles';
import { type Point } from '@/shared/styles/tokens';

type DayProps = {
  day: number;
  state: DayState;
  color?: string;
  point: Point;
  onPress?: () => void;
};

export const Day = ({ day, state, color, point, onPress }: DayProps) => {
  if (state === 'outside') return <View style={styles.cell} />;

  return (
    <Pressable
      style={styles.cell}
      onPress={onPress}
      disabled={!onPress || state === 'future'}
      accessibilityRole="button"
      accessibilityLabel={`${day}일`}
      accessibilityState={{ selected: state === 'selected' }}
    >
      <View style={[styles.ring, getRingStyles(state, point)]}>
        <View style={[styles.color, getColorStyles(state, color, point)]} />
      </View>
      <Text style={[styles.day, getDayStyles(state, point)]}>{day}</Text>
    </Pressable>
  );
};
