import { StyleSheet } from 'react-native';

import { color, space, text } from '@/shared/styles/tokens';

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.lg,
    backgroundColor: color.brand.navy,
  },

  logo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space.xs,
  },

  dot: {
    marginTop: space.sm,
  },

  tagline: {
    flexDirection: 'row',
    opacity: 0.6,
  },

  letter: {
    ...text.labelMd,
    letterSpacing: 2,
    color: color.brand.onNavy,
  },
});
