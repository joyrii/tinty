import { StyleSheet } from 'react-native';

import { color, space, text } from '@/shared/styles/tokens';

export const styles = StyleSheet.create({
  summary: {
    alignItems: 'center',
  },

  title: {
    ...text.titleLg,
    color: color.text.primary,
    marginTop: space.md,
    textAlign: 'center',
  },

  count: {
    ...text.bodyMd,
    color: color.text.tertiary,
    marginTop: space.sm,
  },

  card: {
    alignSelf: 'stretch',
    marginTop: space.lg,
  },

  hand: {
    ...text.handMd,
    color: color.text.secondary,
    marginTop: space['2xl'],
  },
});
