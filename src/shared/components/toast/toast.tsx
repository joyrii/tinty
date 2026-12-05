import { StyleProp, Text, View, ViewStyle } from 'react-native';

import { CheckIcon, InfoIcon } from '@/shared/assets/icons';
import {
  ICON_SIZE,
  iconColors,
  styles,
  ToastType,
} from '@/shared/components/toast/toast.styles';

const icons = {
  info: InfoIcon,
  success: CheckIcon,
  error: InfoIcon,
};

type ToastProps = {
  message: string;
  type?: ToastType;
  style?: StyleProp<ViewStyle>;
};

export const Toast = ({ message, type = 'info', style }: ToastProps) => {
  const Icon = icons[type];

  return (
    <View
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      style={[styles.base, style]}
    >
      <Icon width={ICON_SIZE} height={ICON_SIZE} color={iconColors[type]} />

      <Text style={styles.message}>{message}</Text>
    </View>
  );
};
