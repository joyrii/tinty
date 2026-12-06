import { StyleSheet } from 'react-native';

import { color, space, text } from '@/shared/styles/tokens';

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: color.bg.canvas,
  },

  header: {
    alignItems: 'flex-end',
    paddingTop: space.sm,
    paddingHorizontal: space.lg,
  },

  hidden: {
    opacity: 0,
  },

  slide: {
    alignItems: 'center',
    paddingTop: space['4xl'],
    paddingHorizontal: space.xl,
  },

  title: {
    ...text.titleLg,
    color: color.text.primary,
    marginTop: space['4xl'],
    textAlign: 'center',
  },

  body: {
    ...text.bodyLg,
    color: color.text.secondary,
    marginTop: space.lg,
    textAlign: 'center',
  },

  footer: {
    alignItems: 'center',
    gap: space['5xl'],
    paddingHorizontal: space.xl,
    paddingBottom: space['2xl'],
  },

  next: {
    alignSelf: 'stretch',
  },
});

export const getSkipStyles = (isLast: boolean) => {
  if (!isLast) return undefined;
  return styles.hidden;
};

export const getSlideStyles = (width: number) => ({
  width,
});
