import { StyleSheet } from 'react-native';

import { color, space, text } from '@/shared/styles/tokens';

export const styles = StyleSheet.create({
  group: {
    paddingTop: space.lg,
    paddingBottom: space.xs,
    paddingHorizontal: space.xl,
    ...text.labelMd,
    color: color.text.tertiary,
  },
});
