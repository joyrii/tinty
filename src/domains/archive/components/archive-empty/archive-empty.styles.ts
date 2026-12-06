import { StyleSheet } from 'react-native';

import { color, radius, space, text } from '@/shared/styles/tokens';

export const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    gap: space.sm,
    padding: space.xl,
    borderRadius: radius.xl,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: color.border.subtle,
    backgroundColor: color.bg.surface,
  },

  title: {
    ...text.titleSm,
    color: color.text.primary,
  },

  body: {
    ...text.bodyMd,
    color: color.text.secondary,
  },

  button: {
    alignSelf: 'center',
  },
});
