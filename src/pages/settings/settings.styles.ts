import { StyleSheet } from 'react-native';

import { color, font, space, text } from '@/shared/styles/tokens';

const LOGO_SIZE = 22;
const TAGLINE_SPACING = 1.5;

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: color.bg.canvas,
  },

  content: {
    paddingBottom: space['3xl'],
  },

  group: {
    paddingTop: space.lg,
    paddingBottom: space.xs,
    paddingHorizontal: space.xl,
    ...text.labelMd,
    color: color.text.tertiary,
  },

  note: {
    paddingHorizontal: space.xl,
    ...text.caption,
    color: color.text.tertiary,
  },

  brand: {
    alignItems: 'center',
    gap: space.xs,
    marginTop: space['2xl'],
  },

  logo: {
    fontFamily: font.numSemiBold,
    fontSize: LOGO_SIZE,
    color: color.brand.navy,
  },

  tagline: {
    ...text.caption,
    letterSpacing: TAGLINE_SPACING,
    color: color.text.tertiary,
  },

  toast: {
    position: 'absolute',
    left: space.xl,
    right: space.xl,
    bottom: space.xl,
  },
});
