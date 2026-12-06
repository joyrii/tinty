import { StyleSheet } from 'react-native';

import {
  borderWidth,
  color,
  radius,
  shadow,
  space,
  text,
} from '@/shared/styles/tokens';

const CIRCLE_SIZE = 144;

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: color.overlay.scrim,
  },

  backdrop: {
    position: 'absolute',
    inset: 0,
  },

  modal: {
    width: 320,
    alignItems: 'center',
    gap: space.md,
    paddingTop: space['2xl'],
    paddingHorizontal: space['2xl'],
    paddingBottom: space.xl,
    borderRadius: radius.xl,
    backgroundColor: color.bg.surface,
    ...shadow.lg,
  },

  eyebrow: {
    ...text.labelMd,
    color: color.text.secondary,
  },

  stage: {
    alignSelf: 'stretch',
    height: CIRCLE_SIZE + space['2xl'],
  },

  circle: {
    alignSelf: 'center',
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: radius.full,
    borderWidth: borderWidth.hairline,
    borderColor: color.border.subtle,
  },

  character: {
    position: 'absolute',
    bottom: 0,
    left: '50%',
    marginLeft: space['4xl'],
  },

  hand: {
    ...text.handMd,
    color: color.text.secondary,
    textAlign: 'center',
  },

  confirm: {
    alignSelf: 'stretch',
    marginTop: space.xs,
  },

  reroll: {
    alignSelf: 'stretch',
  },

  hint: {
    ...text.caption,
    color: color.text.tertiary,
  },

  toast: {
    position: 'absolute',
    left: space.xl,
    right: space.xl,
  },
});

export const getCircleStyles = (fill: string) => ({ backgroundColor: fill });

export const getToastStyles = (bottomInset: number) => ({
  bottom: bottomInset + space['6xl'],
});
