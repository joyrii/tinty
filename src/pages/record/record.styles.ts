import { StyleSheet } from 'react-native';

import {
  color,
  iconSize,
  type Point,
  space,
  text,
} from '@/shared/styles/tokens';

export const MEMO_ICON_SIZE = iconSize.xs;

const COLUMNS = 3;

export const getTileSize = (screenWidth: number) =>
  (screenWidth - space.xl * 2 - space.sm * (COLUMNS - 1)) / COLUMNS;

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: color.bg.canvas,
  },

  band: {
    gap: space['2xs'],
    paddingHorizontal: space.xl,
    paddingVertical: space.md,
  },

  bandLabel: {
    ...text.labelSm,
  },

  bandDate: {
    ...text.titleSm,
  },

  content: {
    gap: space.lg,
    paddingTop: space.xl,
    paddingHorizontal: space.xl,
    paddingBottom: space['3xl'],
  },

  head: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  title: {
    ...text.titleSm,
    color: color.text.primary,
  },

  caption: {
    ...text.caption,
    color: color.text.tertiary,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.sm,
  },

  memoHint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
  },

  memoHintText: {
    ...text.labelSm,
    color: color.text.tertiary,
  },

  emptyHint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    paddingTop: space.sm,
  },

  emptyHintText: {
    ...text.handMd,
    color: color.text.secondary,
  },

  bottomBar: {
    paddingTop: space.md,
    paddingHorizontal: space.xl,
    paddingBottom: space.md,
    backgroundColor: color.bg.canvas,
  },

  button: {
    alignSelf: 'stretch',
  },
});

export const getBandStyles = (point: Point) => ({
  band: { backgroundColor: point.main },
  text: { color: point.onPoint },
});
