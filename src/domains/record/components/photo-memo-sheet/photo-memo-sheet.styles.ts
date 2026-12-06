import { StyleSheet } from 'react-native';

import { color, radius, space, text } from '@/shared/styles/tokens';

const PHOTO_HEIGHT = 176;

export const styles = StyleSheet.create({
  content: {
    gap: space.lg,
    paddingHorizontal: space['2xl'],
    paddingBottom: space['2xl'],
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

  count: {
    ...text.labelMd,
    color: color.text.tertiary,
  },

  photo: {
    height: PHOTO_HEIGHT,
    borderRadius: radius.md,
    backgroundColor: color.bg.sunken,
  },

  button: {
    alignSelf: 'stretch',
  },
});
