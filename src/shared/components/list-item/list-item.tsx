import { type FC } from 'react';
import { Pressable, Text } from 'react-native';
import { type SvgProps } from 'react-native-svg';

import { ChevronRightIcon } from '@/shared/assets/icons';
import {
  CHEVRON_SIZE,
  getItemStyles,
  LEADING_SIZE,
  type ListItemTrailing,
  styles,
} from '@/shared/components/list-item/list-item.styles';
import { Switch } from '@/shared/components/switch/switch';
import { brandPoint, color, type Point } from '@/shared/styles/tokens';

type ListItemProps = {
  title: string;
  icon: FC<SvgProps>;
  trailing?: ListItemTrailing;
  value?: string;
  checked?: boolean;
  onPress?: () => void;
  point?: Point;
};

type TrailingProps = Pick<
  ListItemProps,
  'title' | 'value' | 'checked' | 'onPress' | 'point'
> & { trailing: ListItemTrailing };

const Trailing = ({
  trailing,
  title,
  value,
  checked = false,
  onPress,
  point = brandPoint,
}: TrailingProps) => {
  if (trailing === 'switch') {
    return (
      <Switch
        value={checked}
        onValueChange={() => onPress?.()}
        accessibilityLabel={title}
        point={point}
      />
    );
  }
  if (trailing === 'value') return <Text style={styles.value}>{value}</Text>;
  return (
    <ChevronRightIcon
      width={CHEVRON_SIZE}
      height={CHEVRON_SIZE}
      color={color.icon.secondary}
    />
  );
};

export const ListItem = ({
  title,
  icon: Icon,
  trailing = 'chevron',
  value,
  checked,
  onPress,
  point,
}: ListItemProps) => (
  <Pressable
    onPress={onPress}
    disabled={!onPress}
    style={({ pressed }) => getItemStyles(pressed)}
    accessibilityRole="button"
  >
    <Icon
      width={LEADING_SIZE}
      height={LEADING_SIZE}
      color={color.icon.primary}
    />
    <Text style={styles.title}>{title}</Text>
    <Trailing
      trailing={trailing}
      title={title}
      value={value}
      checked={checked}
      onPress={onPress}
      point={point}
    />
  </Pressable>
);
