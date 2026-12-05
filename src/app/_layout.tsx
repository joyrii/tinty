import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';

import { fonts } from '@/shared/styles/fonts';

export default function RootLayout() {
  const [loaded] = useFonts(fonts);
  if (!loaded) return null;

  return <Stack screenOptions={{ headerShown: false }} />;
}
