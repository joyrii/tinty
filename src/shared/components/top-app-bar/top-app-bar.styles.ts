import { StyleSheet } from 'react-native';

import { color, space, text } from '@/shared/styles/tokens';

export type TopAppBarType = 'large' | 'back' | 'close';

export const BAR_HEIGHT = 56;
const SIDE_WIDTH = 44;

export const styles = StyleSheet.create({
  base: {
    height: BAR_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: color.bg.canvas,
  },

  large: {
    paddingLeft: space.xl,
    paddingRight: space.sm,
  },

  compact: {
    paddingHorizontal: space.sm,
  },

  largeTitle: {
    ...text.titleLg,
    flex: 1,
    color: color.text.primary,
  },

  title: {
    ...text.titleSm,
    flex: 1,
    textAlign: 'center',
    color: color.text.primary,
  },

  side: {
    width: SIDE_WIDTH,
  },
});
