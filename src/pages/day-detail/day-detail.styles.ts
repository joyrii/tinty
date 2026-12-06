import { StyleSheet } from 'react-native';

import {
  getBorderColor,
  type GridBorder,
} from '@/domains/grid/utils/grid-border';
import { color, gridImage, type Point, space } from '@/shared/styles/tokens';

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
  },

  dim: {
    position: 'absolute',
    inset: 0,
    backgroundColor: color.overlay.scrim,
  },

  top: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: color.bg.surface,
  },

  actions: {
    position: 'absolute',
    left: space.xl,
    right: space.xl,
  },
});

export const getScreenStyles = (border: GridBorder, point: Point) => ({
  backgroundColor:
    getBorderColor(border, point) ?? gridImage.borderColors.black,
});

export const getTopPosition = (topInset: number) => ({
  paddingTop: topInset,
});

export const getActionsPosition = (bottomInset: number) => ({
  bottom: bottomInset + space.xl,
});
