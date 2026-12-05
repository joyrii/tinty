import { Pressable, StyleProp, Text, ViewStyle } from 'react-native';

import {
  ChipSize,
  getSizeStyles,
  getStateStyles,
  getTextColor,
  sizes,
  styles,
} from '@/shared/components/chip/chip.styles';
import { brandPoint, type Point } from '@/shared/styles/tokens';

type ChipProps = {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  size?: ChipSize;
  disabled?: boolean;
  point?: Point;
  style?: StyleProp<ViewStyle>;
};

export const Chip = ({
  label,
  selected = false,
  onPress,
  size = 'md',
  disabled = false,
  point = brandPoint,
  style,
}: ChipProps) => {
  const textColor = getTextColor(point, selected, disabled);

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ selected, disabled }}
      style={({ pressed }) => [
        styles.base,
        getSizeStyles(size),
        getStateStyles(point, selected, pressed, disabled),
        style,
      ]}
    >
      <Text style={[sizes[size].label, { color: textColor }]}>{label}</Text>
    </Pressable>
  );
};
