import { StyleSheet } from 'react-native';

import { color, radius, space, text } from '@/shared/styles/tokens';

const PHOTO_SIZE = 100;

export const styles = StyleSheet.create({
  content: {
    gap: space.lg,
    paddingBottom: space['2xl'],
  },

  head: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: space['2xl'],
  },

  title: {
    ...text.titleSm,
    color: color.text.primary,
  },

  count: {
    ...text.labelMd,
    color: color.text.tertiary,
  },

  photos: {
    gap: space.sm,
    paddingHorizontal: space['2xl'],
  },

  photo: {
    width: PHOTO_SIZE,
    height: PHOTO_SIZE,
    borderRadius: radius.md,
    backgroundColor: color.bg.sunken,
  },

  note: {
    ...text.labelSm,
    color: color.text.tertiary,
    paddingHorizontal: space['2xl'],
  },

  button: {
    alignSelf: 'stretch',
    marginHorizontal: space['2xl'],
  },
});
