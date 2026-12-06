import { StyleSheet } from 'react-native';

import { color, space, text } from '@/shared/styles/tokens';

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: color.bg.canvas,
  },

  content: {
    gap: space['2xl'],
    paddingHorizontal: space.xl,
    paddingBottom: space['3xl'],
  },

  today: {
    gap: space.sm,
  },

  date: {
    ...text.labelMd,
    color: color.text.tertiary,
  },
});
