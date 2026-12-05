import { StyleSheet } from 'react-native';

import { color, radius, shadow, space, text } from '@/shared/styles/tokens';

export type DialogType = keyof typeof confirmVariants;

export const confirmVariants = {
  confirm: 'primary',
  destructive: 'danger',
} as const;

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

  dialog: {
    width: 296,
    gap: space.sm,
    padding: space['2xl'],
    paddingBottom: space.xl,
    borderRadius: radius.xl,
    backgroundColor: color.bg.surface,
    ...shadow.lg,
  },

  title: {
    ...text.titleSm,
    color: color.text.primary,
  },

  body: {
    ...text.bodyMd,
    color: color.text.secondary,
  },

  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: space.xs,
    paddingTop: space.lg,
  },
});
