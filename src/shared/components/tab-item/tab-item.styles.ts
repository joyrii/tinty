import { StyleSheet } from 'react-native';

import { color, iconSize, radius, space, text } from '@/shared/styles/tokens';

export const ICON_SIZE = iconSize.lg;

export const styles = StyleSheet.create({
  base: {
    width: 96,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
  },

  indicator: {
    width: 80,
    alignItems: 'center',
    gap: space['2xs'],
    paddingVertical: space.xs,
    paddingHorizontal: space.sm,
    borderRadius: radius.md,
  },

  indicatorPressed: {
    backgroundColor: color.bg.sunken,
  },

  activeLabel: {
    ...text.labelMd,
    color: color.nav.active,
  },

  inactiveLabel: {
    ...text.labelSm,
    color: color.nav.inactive,
  },
});

export const getIndicatorStyles = (active: boolean, pressed: boolean) => {
  if (pressed && !active) return [styles.indicator, styles.indicatorPressed];
  return styles.indicator;
};

export const getIconColor = (active: boolean) => {
  if (active) return color.nav.active;
  return color.nav.inactive;
};

export const getLabelStyles = (active: boolean) => {
  if (active) return styles.activeLabel;
  return styles.inactiveLabel;
};
