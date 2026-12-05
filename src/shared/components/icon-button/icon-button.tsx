import { FC } from 'react';
import { Pressable, StyleProp, ViewStyle } from 'react-native';
import { SvgProps } from 'react-native-svg';

import {
  getIconColor,
  getSizeStyles,
  getVariantStyles,
  IconButtonSize,
  IconButtonVariant,
  sizes,
  styles,
} from '@/shared/components/icon-button/icon-button.styles';
import { brandPoint, type Point } from '@/shared/styles/tokens';

type IconButtonProps = {
  icon: FC<SvgProps>;
  accessibilityLabel: string;
  onPress?: () => void;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  disabled?: boolean;
  point?: Point;
  style?: StyleProp<ViewStyle>;
};

export const IconButton = ({
  icon: Icon,
  accessibilityLabel,
  onPress,
  variant = 'ghost',
  size = 'md',
  disabled = false,
  point = brandPoint,
  style,
}: IconButtonProps) => {
  const { icon: iconPx, hitSlop } = sizes[size];
  const iconColor = getIconColor(variant, point, disabled);

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      hitSlop={hitSlop}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.base,
        getSizeStyles(size),
        getVariantStyles(variant, point, pressed, disabled),
        style,
      ]}
    >
      <Icon width={iconPx} height={iconPx} color={iconColor} />
    </Pressable>
  );
};
