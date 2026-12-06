import { StyleSheet } from 'react-native';

import { brandPoint, color, makePoint, space } from '@/shared/styles/tokens';

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: color.bg.canvas,
  },

  content: {
    paddingTop: space.sm,
    paddingHorizontal: space.xl,
    paddingBottom: space['3xl'],
  },

  bottomBar: {
    flexDirection: 'row',
    gap: space.md,
    paddingVertical: space.md,
    paddingHorizontal: space.xl,
    backgroundColor: color.bg.canvas,
  },

  save: {
    flex: 1,
  },

  toast: {
    position: 'absolute',
    left: space.xl,
    right: space.xl,
    bottom: space['6xl'] + space['3xl'],
  },
});

export const getRecapPoint = (hex?: string) => {
  if (!hex) return brandPoint;
  return makePoint(hex);
};
