import { StyleSheet } from 'react-native';
import { FadeInDown, FadeOutDown } from 'react-native-reanimated';

import {
  color,
  iconSize,
  motion,
  radius,
  shadow,
  space,
  text,
} from '@/shared/styles/tokens';

export type ToastType = keyof typeof iconColors;

export const ICON_SIZE = iconSize.md;

export const enterAnimation = FadeInDown.duration(motion.slow);
export const exitAnimation = FadeOutDown.duration(motion.slow);

export const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    paddingVertical: space.md,
    paddingHorizontal: space.lg,
    borderRadius: radius.lg,
    backgroundColor: color.bg.inverse,
    ...shadow.md,
  },

  message: {
    ...text.bodyMd,
    flex: 1,
    color: color.text.inverse,
  },
});

export const iconColors = {
  info: color.text.inverse,
  success: color.status.success,
  error: color.status.danger,
};
