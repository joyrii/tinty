import { StyleSheet } from 'react-native';

import {
  color,
  iconSize,
  type Point,
  pressedColor,
  radius,
} from '@/shared/styles/tokens';

export type IconButtonVariant = 'filled' | 'tonal' | 'ghost';
export type IconButtonSize = keyof typeof sizes;

export const sizes = {
  lg: {
    box: 56,
    icon: iconSize.lg,
    hitSlop: 0,
  },
  md: {
    box: 44,
    icon: iconSize.md,
    hitSlop: 2,
  },
  sm: {
    box: 36,
    icon: iconSize.sm,
    hitSlop: 6,
  },
};

export const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
  },

  disabled: {
    backgroundColor: color.bg.muted,
  },

  ghostPressed: {
    backgroundColor: color.bg.sunken,
  },
});

export const getSizeStyles = (size: IconButtonSize) => {
  const { box } = sizes[size];
  return { width: box, height: box };
};

export const getVariantStyles = (
  variant: IconButtonVariant,
  point: Point,
  pressed: boolean,
  disabled: boolean,
) => {
  if (variant === 'filled') {
    if (disabled) return styles.disabled;
    if (pressed) return { backgroundColor: pressedColor(point.main) };
    return { backgroundColor: point.main };
  }
  if (variant === 'tonal') {
    if (disabled) return styles.disabled;
    if (pressed) return { backgroundColor: pressedColor(point.soft, 0.08) };
    return { backgroundColor: point.soft };
  }
  if (pressed && !disabled) return styles.ghostPressed;
  return null;
};

export const getIconColor = (
  variant: IconButtonVariant,
  point: Point,
  disabled: boolean,
) => {
  if (disabled) return color.icon.disabled;
  if (variant === 'filled') return point.onPoint;
  if (variant === 'tonal') return point.strong;
  return color.icon.primary;
};
