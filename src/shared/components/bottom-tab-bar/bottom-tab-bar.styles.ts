import { StyleSheet } from 'react-native';

import { borderWidth, color, space } from '@/shared/styles/tokens';

export const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: space['2xl'],
    backgroundColor: color.bg.surface,
    borderTopWidth: borderWidth.hairline,
    borderTopColor: color.border.subtle,
  },
});

export const getBottomInsetStyles = (bottomInset: number) => ({
  paddingBottom: bottomInset + space.sm,
});
