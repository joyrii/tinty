import { type FC } from 'react';
import { Pressable, type StyleProp, Text, type ViewStyle } from 'react-native';
import Animated, { FadeInDown, FadeOutDown } from 'react-native-reanimated';
import { type SvgProps } from 'react-native-svg';

import {
  getActionStyles,
  ICON_SIZE,
  styles,
} from '@/domains/archive/components/day-actions/day-actions.styles';
import { color, motion } from '@/shared/styles/tokens';

export type DayAction = {
  key: string;
  label: string;
  icon: FC<SvgProps>;
  onPress: () => void;
};

type DayActionsProps = {
  actions: DayAction[];
  style?: StyleProp<ViewStyle>;
};

export const DayActions = ({ actions, style }: DayActionsProps) => (
  <Animated.View
    entering={FadeInDown.duration(motion.base)}
    exiting={FadeOutDown.duration(motion.base)}
    style={[styles.panel, style]}
  >
    {actions.map(({ key, label, icon: Icon, onPress }) => (
      <Pressable
        key={key}
        onPress={onPress}
        style={({ pressed }) => getActionStyles(pressed)}
        accessibilityRole="button"
        accessibilityLabel={label}
      >
        <Icon width={ICON_SIZE} height={ICON_SIZE} color={color.icon.primary} />
        <Text style={styles.label}>{label}</Text>
      </Pressable>
    ))}
  </Animated.View>
);
