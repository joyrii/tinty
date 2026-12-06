import { StyleSheet } from 'react-native';

import { color, iconSize, radius, space, text } from '@/shared/styles/tokens';

export const ARROW_SIZE = iconSize.md;

export const styles = StyleSheet.create({
  entry: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    paddingVertical: space.lg,
    paddingLeft: space.lg,
    paddingRight: space.md,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: color.border.subtle,
    backgroundColor: color.bg.surface,
  },

  pressed: {
    backgroundColor: color.bg.sunken,
  },

  text: {
    flex: 1,
    gap: space['2xs'],
  },

  title: {
    ...text.bodyLgStrong,
    color: color.text.primary,
  },

  caption: {
    ...text.caption,
    color: color.text.tertiary,
  },
});

export const getPressedStyles = (pressed: boolean) => {
  if (!pressed) return undefined;
  return styles.pressed;
};
