import { type BottomTabBarProps, Tabs } from 'expo-router/js-tabs';

import {
  BottomTabBar,
  type TabKey,
} from '@/shared/components/bottom-tab-bar/bottom-tab-bar';

const renderTabBar = ({ state, navigateToTab }: BottomTabBarProps) => {
  const activeKey = state.routes[state.index].name as TabKey;

  const handleTabPress = (key: TabKey) => {
    const target = state.routes.find((route) => route.name === key);

    if (target) navigateToTab(target.key);
  };

  return <BottomTabBar activeKey={activeKey} onTabPress={handleTabPress} />;
};

export default function TabsLayout() {
  return (
    <Tabs tabBar={renderTabBar} screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="today" />
      <Tabs.Screen name="archive" />
      <Tabs.Screen name="settings" />
    </Tabs>
  );
}
