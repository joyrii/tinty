import { StyleSheet } from 'react-native';

import { color, radius, shadow, space } from '@/shared/styles/tokens';

const HANDLE_WIDTH = 36;
const HANDLE_HEIGHT = 4;

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: color.overlay.scrim,
  },

  backdrop: {
    position: 'absolute',
    inset: 0,
  },

  root: {
    flex: 1,
  },

  sheet: {
    gap: space.sm,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    backgroundColor: color.bg.surface,
    ...shadow.lg,
  },

  handleArea: {
    alignItems: 'center',
    paddingVertical: space.sm,
  },

  handle: {
    width: HANDLE_WIDTH,
    height: HANDLE_HEIGHT,
    borderRadius: radius.full,
    backgroundColor: color.border.default,
  },
});

export const getInsetStyles = (bottom: number) => ({
  paddingBottom: bottom,
});
