import { PixelRatio, StyleSheet } from 'react-native';

import {
  color,
  gridImage,
  iconSize,
  radius,
  space,
  text,
} from '@/shared/styles/tokens';

const PREVIEW_HEIGHT = 340;
const DAY_LINE_HEIGHT = 44;

export const PREVIEW_WIDTH =
  (PREVIEW_HEIGHT * gridImage.width) / gridImage.height;
export const EDIT_ICON_SIZE = iconSize.sm;
export const CAPTURE_WIDTH = gridImage.width / PixelRatio.get();

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: color.bg.canvas,
  },

  content: {
    gap: space.lg,
    paddingTop: space.sm,
    paddingHorizontal: space.xl,
    paddingBottom: space['3xl'],
  },

  preview: {
    alignSelf: 'center',
  },

  dayLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    height: DAY_LINE_HEIGHT,
    paddingHorizontal: space.md,
    borderRadius: radius.md,
    backgroundColor: color.bg.sunken,
  },

  dayLineInput: {
    flex: 1,
    padding: 0,
    ...text.bodyMd,
    color: color.text.primary,
  },

  section: {
    gap: space.sm,
  },

  sectionHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
  },

  sectionTitle: {
    ...text.titleSm,
    color: color.text.primary,
  },

  caption: {
    ...text.caption,
    color: color.text.tertiary,
  },

  layouts: {
    flexDirection: 'row',
    gap: space.md,
  },

  borders: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.sm,
  },

  bottomBar: {
    flexDirection: 'row',
    gap: space.md,
    paddingTop: space.md,
    paddingHorizontal: space.xl,
    paddingBottom: space.md,
    backgroundColor: color.bg.canvas,
  },

  save: {
    flex: 1,
  },

  capture: {
    position: 'absolute',
    top: 0,
    left: -CAPTURE_WIDTH * 2,
  },

  toast: {
    position: 'absolute',
    left: space.xl,
    right: space.xl,
    bottom: space['6xl'] + space['3xl'],
  },
});
