import { StyleSheet } from 'react-native';

import {
  borderWidth,
  color,
  type Point,
  pressedColor,
  radius,
  space,
  text,
} from '@/shared/styles/tokens';

export type ChipSize = keyof typeof sizes;

export const sizes = {
  md: {
    height: 36,
    paddingHorizontal: space.lg,
    label: text.labelMd,
  },
  sm: {
    height: 30,
    paddingHorizontal: space.md,
    label: text.labelSm,
  },
};

export const styles = StyleSheet.create({
  base: {
    alignSelf: 'flex-start',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
    borderWidth: borderWidth.hairline,
  },

  default: {
    backgroundColor: color.bg.surface,
    borderColor: color.border.default,
  },

  pressed: {
    backgroundColor: color.bg.sunken,
    borderColor: color.border.strong,
  },

  disabled: {
    backgroundColor: color.bg.muted,
    borderColor: 'transparent',
  },
});

export const getSizeStyles = (size: ChipSize) => {
  const { height, paddingHorizontal } = sizes[size];

  return {
    height,
    paddingHorizontal,
  };
};

export const getStateStyles = (
  point: Point,
  selected: boolean,
  pressed: boolean,
  disabled: boolean,
) => {
  if (disabled) return styles.disabled;
  if (selected && pressed) {
    return {
      borderWidth: borderWidth.focus,
      backgroundColor: pressedColor(point.soft, 0.08),
      borderColor: point.line,
    };
  }
  if (selected) {
    return {
      borderWidth: borderWidth.focus,
      backgroundColor: point.soft,
      borderColor: point.line,
    };
  }
  if (pressed) return styles.pressed;
  return styles.default;
};

export const getTextColor = (
  point: Point,
  selected: boolean,
  disabled: boolean,
) => {
  if (disabled) return color.text.disabled;
  if (selected) return point.strong;
  return color.text.secondary;
};
