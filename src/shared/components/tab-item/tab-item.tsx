import { FC } from 'react';
import { Pressable, Text, View } from 'react-native';
import { SvgProps } from 'react-native-svg';

import {
  getIconColor,
  getIndicatorStyles,
  getLabelStyles,
  ICON_SIZE,
  styles,
} from '@/shared/components/tab-item/tab-item.styles';

export type TabItemProps = {
  label: string;
  icon: FC<SvgProps>;
  active?: boolean;
  onPress?: () => void;
};

export const TabItem = ({
  label,
  icon: Icon,
  active = false,
  onPress,
}: TabItemProps) => {
  return (
    <View style={styles.base}>
      <Pressable
        onPress={onPress}
        accessibilityRole="tab"
        accessibilityLabel={label}
        accessibilityState={{ selected: active }}
        style={({ pressed }) => getIndicatorStyles(active, pressed)}
      >
        <Icon
          width={ICON_SIZE}
          height={ICON_SIZE}
          color={getIconColor(active)}
        />

        <Text style={getLabelStyles(active)}>{label}</Text>
      </Pressable>
    </View>
  );
};
