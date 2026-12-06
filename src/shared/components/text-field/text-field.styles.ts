import { StyleSheet } from 'react-native';

import {
  borderWidth,
  color,
  type Point,
  radius,
  space,
  text,
} from '@/shared/styles/tokens';

export type TextFieldState = 'default' | 'focused' | 'error' | 'disabled';

const FIELD_HEIGHT = 96;

export const styles = StyleSheet.create({
  container: {
    gap: space.sm,
  },

  label: {
    ...text.labelMd,
    color: color.text.secondary,
  },

  field: {
    height: FIELD_HEIGHT,
    paddingVertical: space.md,
    paddingHorizontal: space.lg,
    borderRadius: radius.md,
    borderWidth: borderWidth.focus,
    borderColor: 'transparent',
    ...text.bodyMd,
    color: color.text.primary,
    textAlignVertical: 'top',
  },

  helper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  message: {
    ...text.caption,
    color: color.status.danger,
  },

  counter: {
    ...text.caption,
    color: color.text.tertiary,
  },

  counterError: {
    color: color.status.danger,
  },
});

export const getTextFieldState = (
  focused: boolean,
  over: boolean,
  disabled: boolean,
): TextFieldState => {
  if (disabled) return 'disabled';
  if (over) return 'error';
  if (focused) return 'focused';
  return 'default';
};

export const getFieldStyles = (state: TextFieldState, point: Point) => {
  if (state === 'disabled') {
    return {
      backgroundColor: color.bg.muted,
      color: color.text.disabled,
    };
  }

  if (state === 'error') {
    return {
      backgroundColor: color.bg.sunken,
      borderColor: color.status.danger,
    };
  }

  if (state === 'focused') {
    return {
      backgroundColor: color.bg.surface,
      borderColor: point.strong,
    };
  }

  return { backgroundColor: color.bg.sunken };
};
