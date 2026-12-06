import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import {
  setupNotifications,
  syncDailyNotification,
} from '@/domains/settings/utils/daily-notification';
import { loadSettings } from '@/domains/settings/utils/settings-storage';
import { fonts } from '@/shared/styles/fonts';

export default function RootLayout() {
  const [loaded] = useFonts(fonts);

  useEffect(() => {
    setupNotifications().then(() => syncDailyNotification(loadSettings()));
  }, []);

  if (!loaded) return null;

  return (
    <GestureHandlerRootView style={styles.root}>
      <Stack screenOptions={{ headerShown: false }} />
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
