import { StyleProp, View, ViewStyle } from 'react-native';

import {
  getCircleStyles,
  getRingStyles,
  getSizeStyles,
  styles,
  SwatchSize,
} from '@/shared/components/swatch/swatch.styles';

type SwatchProps = {
  color?: string;
  selected?: boolean;
  size?: SwatchSize;
  style?: StyleProp<ViewStyle>;
};

export const Swatch = ({
  color,
  selected = false,
  size = 'md',
  style,
}: SwatchProps) => {
  const sizeStyles = getSizeStyles(size);

  return (
    <View
      style={[styles.outer, sizeStyles.outer, getRingStyles(selected), style]}
    >
      <View
        style={[styles.circle, sizeStyles.circle, getCircleStyles(color)]}
      />
    </View>
  );
};
