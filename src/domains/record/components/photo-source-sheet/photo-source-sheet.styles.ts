import { StyleSheet } from 'react-native';

import {
  color,
  iconSize,
  type Point,
  radius,
  space,
  text,
} from '@/shared/styles/tokens';

export const ICON_SIZE = iconSize.lg;
const ICON_WRAP_SIZE = 44;

export const styles = StyleSheet.create({
  content: {
    gap: space.xs,
    paddingBottom: space['2xl'],
  },

  title: {
    ...text.titleSm,
    color: color.text.primary,
    paddingTop: space.lg,
    paddingHorizontal: space.xl,
    paddingBottom: space.sm,
  },

  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    paddingVertical: space.md,
    paddingHorizontal: space.xl,
  },

  pressed: {
    backgroundColor: color.bg.sunken,
  },

  iconWrap: {
    width: ICON_WRAP_SIZE,
    height: ICON_WRAP_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
  },

  text: {
    flex: 1,
    gap: space['2xs'],
  },

  label: {
    ...text.bodyLgStrong,
    color: color.text.primary,
  },

  caption: {
    ...text.bodyMd,
    color: color.text.tertiary,
  },
});

export const getPressedStyles = (pressed: boolean) => {
  if (!pressed) return undefined;
  return styles.pressed;
};

export const getIconWrapStyles = (point: Point) => ({
  backgroundColor: point.soft,
});
