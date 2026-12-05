import { StyleSheet, Text, View } from 'react-native';

import { color, text } from '@/shared/styles/tokens';

export default function TodayScreen() {
  return (
    <View style={styles.screen}>
      <Text style={text.titleMd}>오늘</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: color.bg.canvas,
  },
});
