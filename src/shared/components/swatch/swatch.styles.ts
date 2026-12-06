import { StyleSheet } from 'react-native';

import { borderWidth, color, radius } from '@/shared/styles/tokens';

export type SwatchSize = keyof typeof sizes;

export const sizes = {
  sm: {
    outer: 28,
    circle: 20,
  },
  md: {
    outer: 40,
    circle: 32,
  },
  lg: {
    outer: 80,
    circle: 72,
  },
};

export const styles = StyleSheet.create({
  outer: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
  },

  circle: {
    borderRadius: radius.full,
  },
});

export const getSizeStyles = (size: SwatchSize) => {
  const { outer, circle } = sizes[size];
  return {
    outer: {
      width: outer,
      height: outer,
    },
    circle: {
      width: circle,
      height: circle,
    },
  };
};

export const getRingStyles = (selected: boolean) => {
  if (!selected) return null;
  return {
    borderWidth: borderWidth.focus,
    borderColor: color.text.primary,
  };
};

export const getCircleStyles = (fill?: string) => {
  if (!fill) {
    return {
      borderWidth: borderWidth.focus,
      borderStyle: 'dashed' as const,
      borderColor: color.border.strong,
    };
  }

  return {
    backgroundColor: fill,
    borderWidth: borderWidth.hairline,
    borderStyle: 'solid' as const,
    borderColor: color.border.subtle,
  };
};
