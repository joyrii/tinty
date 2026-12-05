import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  CalendarFillIcon,
  CalendarIcon,
  DropFillIcon,
  DropIcon,
  SettingsFillIcon,
  SettingsIcon,
} from '@/shared/assets/icons';
import {
  getBottomInsetStyles,
  styles,
} from '@/shared/components/bottom-tab-bar/bottom-tab-bar.styles';
import { TabItem } from '@/shared/components/tab-item/tab-item';

const tabs = [
  { key: 'today', label: '오늘', icon: DropIcon, activeIcon: DropFillIcon },
  {
    key: 'archive',
    label: '아카이브',
    icon: CalendarIcon,
    activeIcon: CalendarFillIcon,
  },
  {
    key: 'settings',
    label: '설정',
    icon: SettingsIcon,
    activeIcon: SettingsFillIcon,
  },
] as const;

export type TabKey = (typeof tabs)[number]['key'];

type BottomTabBarProps = {
  activeKey: TabKey;
  onTabPress: (key: TabKey) => void;
};

export const BottomTabBar = ({ activeKey, onTabPress }: BottomTabBarProps) => {
  const { bottom } = useSafeAreaInsets();

  return (
    <View
      accessibilityRole="tabbar"
      style={[styles.base, getBottomInsetStyles(bottom)]}
    >
      {tabs.map(({ key, label, icon, activeIcon }) => {
        const active = key === activeKey;
        return (
          <TabItem
            key={key}
            label={label}
            icon={active ? activeIcon : icon}
            active={active}
            onPress={() => onTabPress(key)}
          />
        );
      })}
    </View>
  );
};
