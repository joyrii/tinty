import { FC } from 'react';
import { Pressable, StyleProp, Text, ViewStyle } from 'react-native';
import { SvgProps } from 'react-native-svg';

import {
  ButtonSize,
  ButtonVariant,
  getSizeStyles,
  getTextColor,
  getVariantStyles,
  sizes,
  styles,
} from '@/shared/components/button/button.styles';
import { brandPoint, Point } from '@/shared/styles/tokens';

type ButtonProps = {
  label: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: FC<SvgProps>;
  disabled?: boolean;
  point?: Point;
  style?: StyleProp<ViewStyle>;
};

export const Button = ({
  label,
  onPress,
  variant = 'primary',
  size = 'lg',
  icon: Icon,
  disabled = false,
  point = brandPoint,
  style,
}: ButtonProps) => {
  const { label: labelStyle, icon: iconPx } = sizes[size];
  const textColor = getTextColor(variant, point, disabled);

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.base,
        getSizeStyles(size, !!Icon),
        getVariantStyles(variant, point, pressed, disabled),
        style,
      ]}
    >
      {Icon && <Icon width={iconPx} height={iconPx} color={textColor} />}

      <Text style={[labelStyle, { color: textColor }]} numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  );
};
