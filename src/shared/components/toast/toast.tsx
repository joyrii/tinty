import { StyleProp, Text, ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';

import { CheckIcon, InfoIcon } from '@/shared/assets/icons';
import {
  enterAnimation,
  exitAnimation,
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
    <Animated.View
      entering={enterAnimation}
      exiting={exitAnimation}
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      style={[styles.base, style]}
    >
      <Icon width={ICON_SIZE} height={ICON_SIZE} color={iconColors[type]} />

      <Text style={styles.message}>{message}</Text>
    </Animated.View>
  );
};
