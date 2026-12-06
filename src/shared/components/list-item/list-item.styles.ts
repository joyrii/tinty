import { StyleSheet } from 'react-native';

import { color, iconSize, space, text } from '@/shared/styles/tokens';

const ITEM_HEIGHT = 56;

export const LEADING_SIZE = iconSize.lg;
export const CHEVRON_SIZE = iconSize.md;

export type ListItemTrailing = 'chevron' | 'switch' | 'value';

export const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    height: ITEM_HEIGHT,
    paddingHorizontal: space.xl,
  },

  pressed: {
    backgroundColor: color.bg.sunken,
  },

  title: {
    flex: 1,
    ...text.bodyLg,
    color: color.text.primary,
  },

  value: {
    ...text.bodyMd,
    color: color.text.tertiary,
  },
});

export const getItemStyles = (pressed: boolean) => {
  if (pressed) return [styles.item, styles.pressed];
  return styles.item;
};
