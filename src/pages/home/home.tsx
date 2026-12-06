import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThisWeek } from '@/domains/home/components/this-week/this-week';
import { TodayColorCard } from '@/domains/home/components/today-color-card/today-color-card';
import { type TodayColorCardState } from '@/domains/home/components/today-color-card/today-color-card.styles';
import { styles } from '@/pages/home/home.styles';
import { TopAppBar } from '@/shared/components/top-app-bar/top-app-bar';
import { brandPoint, makePoint, randomDailyHex } from '@/shared/styles/tokens';
import {
  formatFullDate,
  getWeekdayIndex,
  toDateKey,
} from '@/shared/utils/date';

export const Home = () => {
  const today = new Date();
  const todayIndex = getWeekdayIndex(today);

  const [state, setState] = useState<TodayColorCardState>('closed');
  const [dailyHex] = useState(() => randomDailyHex(toDateKey(today)));

  const isClosed = state === 'closed';
  const point = isClosed ? brandPoint : makePoint(dailyHex);

  const weekColors = Array<string | undefined>(7).fill(undefined);
  if (!isClosed) weekColors[todayIndex] = point.daily;

  const handleCardPress = () => {
    if (state === 'closed') {
      setState('unrecorded');
      return;
    }

    if (state === 'unrecorded') setState('recorded');
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <TopAppBar title="오늘" />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.today}>
          <Text style={styles.date}>{formatFullDate(today)}</Text>

          <TodayColorCard
            state={state}
            point={point}
            onPress={handleCardPress}
          />

          <ThisWeek colors={weekColors} todayIndex={todayIndex} point={point} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
