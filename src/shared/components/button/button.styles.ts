import { StyleSheet } from 'react-native';

import {
  borderWidth,
  color,
  iconSize,
  type Point,
  pressedColor,
  radius,
  space,
  text,
} from '@/shared/styles/tokens';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

export const sizes = {
  lg: {
    height: 52,
    paddingX: space['2xl'],
    paddingLeftWithIcon: space.xl,
    label: text.buttonLg,
    icon: iconSize.md,
  },
  md: {
    height: 44,
    paddingX: space.xl,
    paddingLeftWithIcon: space.lg,
    label: text.buttonMd,
    icon: iconSize.sm,
  },
  sm: {
    height: 36,
    paddingX: space.lg,
    paddingLeftWithIcon: space.md,
    label: text.buttonSm,
    icon: iconSize.xs,
  },
};

export type ButtonSize = keyof typeof sizes;

export const styles = StyleSheet.create({
  base: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.xs,
    borderRadius: radius.md,
  },

  primaryDisabled: {
    backgroundColor: color.bg.muted,
  },

  secondary: {
    backgroundColor: color.bg.surface,
    borderWidth: borderWidth.hairline,
    borderColor: color.border.default,
  },

  secondaryPressed: {
    backgroundColor: color.bg.sunken,
    borderColor: color.border.strong,
  },

  secondaryDisabled: {
    borderColor: color.border.subtle,
  },
});

export const getSizeStyles = (size: ButtonSize, hasIcon: boolean) => {
  const s = sizes[size];
  return {
    height: s.height,
    paddingHorizontal: s.paddingX,
    paddingLeft: hasIcon ? s.paddingLeftWithIcon : s.paddingX,
  };
};

export const getVariantStyles = (
  variant: ButtonVariant,
  point: Point,
  pressed: boolean,
  disabled: boolean,
) => {
  if (variant === 'primary') {
    if (disabled) return styles.primaryDisabled;
    if (pressed) return { backgroundColor: pressedColor(point.main) };
    return { backgroundColor: point.main };
  }
  if (variant === 'secondary') {
    if (disabled) return [styles.secondary, styles.secondaryDisabled];
    if (pressed) return [styles.secondary, styles.secondaryPressed];
    return styles.secondary;
  }
  if (variant === 'danger') {
    if (disabled) return styles.primaryDisabled;
    if (pressed) return { backgroundColor: pressedColor(color.status.danger) };
    return { backgroundColor: color.status.danger };
  }
  if (pressed && !disabled) return { backgroundColor: point.subtle };
  return null;
};

export const getTextColor = (
  variant: ButtonVariant,
  point: Point,
  disabled: boolean,
) => {
  if (disabled) return color.text.disabled;
  if (variant === 'primary') return point.onPoint;
  if (variant === 'secondary') return color.text.primary;
  if (variant === 'danger') return color.text.inverse;
  return point.strong;
};
