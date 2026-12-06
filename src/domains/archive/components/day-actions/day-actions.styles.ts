import { StyleSheet } from 'react-native';

import {
  color,
  iconSize,
  radius,
  shadow,
  space,
  text,
} from '@/shared/styles/tokens';

export const ICON_SIZE = iconSize.lg;

export const styles = StyleSheet.create({
  panel: {
    flexDirection: 'row',
    padding: space.md,
    borderRadius: radius.xl,
    backgroundColor: color.bg.surface,
    ...shadow.lg,
  },

  action: {
    flex: 1,
    alignItems: 'center',
    gap: space.xs,
    paddingVertical: space.sm,
    borderRadius: radius.md,
  },

  pressed: {
    backgroundColor: color.bg.sunken,
  },

  label: {
    ...text.labelSm,
    color: color.text.primary,
  },
});

export const getActionStyles = (pressed: boolean) => {
  if (pressed) return [styles.action, styles.pressed];
  return styles.action;
};
