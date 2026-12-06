import { StyleSheet } from 'react-native';

import { BAR_HEIGHT } from '@/shared/components/top-app-bar/top-app-bar.styles';
import { color, space, text } from '@/shared/styles/tokens';

export const styles = StyleSheet.create({
  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space.xl,
    paddingBottom: BAR_HEIGHT,
  },

  character: {
    marginBottom: space['2xl'],
  },

  title: {
    ...text.titleMd,
    color: color.text.primary,
  },

  message: {
    ...text.bodyMd,
    color: color.text.secondary,
    marginTop: space.md,
    textAlign: 'center',
  },

  actions: {
    alignItems: 'center',
    gap: space.sm,
    marginTop: space['4xl'],
  },

  button: {
    alignSelf: 'center',
  },
});
