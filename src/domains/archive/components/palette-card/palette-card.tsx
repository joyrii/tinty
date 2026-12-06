import { Pressable, Text, View } from 'react-native';

import {
  getDotStyles,
  styles,
} from '@/domains/archive/components/palette-card/palette-card.styles';
import { type RecapColor } from '@/domains/archive/utils/recap';

type PaletteCardProps = {
  colors: RecapColor[];
  onDayPress?: (dateKey: string) => void;
};

export const PaletteCard = ({ colors, onDayPress }: PaletteCardProps) => (
  <View style={styles.card}>
    {colors.map(({ dateKey, day, hex }) => (
      <Pressable
        key={dateKey}
        disabled={!onDayPress}
        onPress={() => onDayPress?.(dateKey)}
        style={styles.day}
      >
        <View style={[styles.dot, getDotStyles(hex)]} />
        <Text style={styles.label}>{day}</Text>
      </Pressable>
    ))}
  </View>
);
