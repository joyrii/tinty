import { StyleSheet } from 'react-native';

import {
  borderWidth,
  brandPoint,
  color,
  type Point,
  radius,
  space,
  text,
} from '@/shared/styles/tokens';

export type TodayColorCardState = 'closed' | 'unrecorded' | 'recorded';

const CIRCLE_SIZE = 132;
export const PHOTO_SIZE = 64;
export const MAX_PHOTOS = 3;

export const styles = StyleSheet.create({
  card: {
    gap: space.lg,
    padding: space['2xl'],
    borderRadius: radius.xl,
  },

  eyebrow: {
    ...text.labelMd,
  },

  stage: {
    height: CIRCLE_SIZE + space.lg,
  },

  circle: {
    alignSelf: 'center',
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: radius.full,
  },

  character: {
    position: 'absolute',
    bottom: 0,
    left: '50%',
    marginLeft: space['4xl'],
  },

  hand: {
    ...text.handMd,
    textAlign: 'center',
  },

  photos: {
    flexDirection: 'row',
    gap: space.xs,
  },

  photo: {
    width: PHOTO_SIZE,
    height: PHOTO_SIZE,
    borderRadius: radius.md,
  },

  more: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  button: {
    alignSelf: 'stretch',
  },
});

export const getThemeStyles = (state: TodayColorCardState, point: Point) => {
  if (state === 'closed') {
    return {
      card: { backgroundColor: color.bg.sunken },
      eyebrow: { color: color.brand.navy },
      hand: { color: color.text.secondary },
      circle: {
        backgroundColor: color.bg.surface,
        borderWidth: borderWidth.focus,
        borderStyle: 'dashed' as const,
        borderColor: color.border.strong,
      },
      characterColor: color.brand.dot,
      buttonPoint: brandPoint,
    };
  }

  return {
    card: { backgroundColor: point.subtle },
    eyebrow: { color: point.strong },
    hand: { color: color.text.secondary },
    circle: {
      backgroundColor: point.daily,
      borderWidth: borderWidth.hairline,
      borderStyle: 'solid' as const,
      borderColor: color.border.subtle,
    },
    characterColor: point.daily,
    buttonPoint: point,
  };
};

export const getMoreStyles = (point: Point) => ({
  backgroundColor: point.soft,
});

export const getMoreTextStyles = (point: Point) => ({
  ...text.labelMd,
  color: point.strong,
});
