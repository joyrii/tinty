import { StyleSheet } from 'react-native';

import { color, type Point, radius, space, text } from '@/shared/styles/tokens';

const THUMBNAIL_SIZE = 44;

export const styles = StyleSheet.create({
  content: {
    gap: space.lg,
    paddingHorizontal: space['2xl'],
    paddingBottom: space['2xl'],
  },

  title: {
    ...text.titleSm,
    color: color.text.primary,
  },

  dayLine: {
    gap: space.xs,
    padding: space.md,
    borderRadius: radius.md,
  },

  dayLineLabel: {
    ...text.labelSm,
  },

  dayLineText: {
    ...text.bodyLgStrong,
    color: color.text.primary,
  },

  memos: {
    gap: space.sm,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
  },

  thumbnail: {
    width: THUMBNAIL_SIZE,
    height: THUMBNAIL_SIZE,
    borderRadius: radius.sm,
    backgroundColor: color.bg.sunken,
  },

  memo: {
    flex: 1,
    ...text.bodyMd,
    color: color.text.primary,
  },

  caption: {
    ...text.caption,
    color: color.text.tertiary,
    textAlign: 'center',
  },

  button: {
    alignSelf: 'stretch',
  },
});

export const getDayLineStyles = (point: Point) => ({
  backgroundColor: point.subtle,
});

export const getDayLineLabelStyles = (point: Point) => ({
  color: point.strong,
});
