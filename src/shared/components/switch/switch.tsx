import { Pressable } from 'react-native';
import Animated, { LinearTransition } from 'react-native-reanimated';

import {
  getDisabledStyles,
  getTrackStyles,
  HIT_SLOP,
  styles,
} from '@/shared/components/switch/switch.styles';
import { brandPoint, motion, type Point } from '@/shared/styles/tokens';

type SwitchProps = {
  value: boolean;
  onValueChange: (value: boolean) => void;
  accessibilityLabel?: string;
  disabled?: boolean;
  point?: Point;
};

export const Switch = ({
  value,
  onValueChange,
  accessibilityLabel,
  disabled = false,
  point = brandPoint,
}: SwitchProps) => (
  <Pressable
    onPress={() => onValueChange(!value)}
    disabled={disabled}
    hitSlop={HIT_SLOP}
    accessibilityRole="switch"
    accessibilityLabel={accessibilityLabel}
    accessibilityState={{ checked: value, disabled }}
    style={[
      styles.track,
      getTrackStyles(value, point),
      getDisabledStyles(disabled),
    ]}
  >
    <Animated.View
      layout={LinearTransition.duration(motion.fast)}
      style={styles.thumb}
    />
  </Pressable>
);
