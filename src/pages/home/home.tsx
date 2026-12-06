import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThisWeek } from '@/domains/home/components/this-week/this-week';
import { TodayColorCard } from '@/domains/home/components/today-color-card/today-color-card';
import { type TodayColorCardState } from '@/domains/home/components/today-color-card/today-color-card.styles';
import { TodayColorModal } from '@/domains/home/components/today-color-modal/today-color-modal';
import { styles } from '@/pages/home/home.styles';
import { TopAppBar } from '@/shared/components/top-app-bar/top-app-bar';
import { brandPoint, makePoint, randomDailyHex } from '@/shared/styles/tokens';
import { formatFullDate, getWeekdayIndex } from '@/shared/utils/date';

const getTodayPoint = (state: TodayColorCardState, dailyHex?: string) => {
  if (state === 'closed' || !dailyHex) return brandPoint;
  return makePoint(dailyHex);
};

export const Home = () => {
  const today = new Date();
  const todayIndex = getWeekdayIndex(today);

  const [state, setState] = useState<TodayColorCardState>('closed');
  const [dailyHex, setDailyHex] = useState<string>();
  const [rerolled, setRerolled] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const point = getTodayPoint(state, dailyHex);

  const weekColors = Array<string | undefined>(7).fill(undefined);
  if (state !== 'closed') weekColors[todayIndex] = point.daily;

  const handleCardPress = () => {
    if (state === 'closed') {
      if (!dailyHex) setDailyHex(randomDailyHex());
      setModalVisible(true);
      return;
    }

    if (state === 'unrecorded') setState('recorded');
  };

  const handleConfirm = () => {
    setModalVisible(false);
    setState('unrecorded');
  };

  const handleReroll = () => {
    setDailyHex(randomDailyHex());
    setRerolled(true);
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
        </View>

        <ThisWeek colors={weekColors} todayIndex={todayIndex} point={point} />
      </ScrollView>

      {dailyHex && (
        <TodayColorModal
          visible={modalVisible}
          color={dailyHex}
          rerolled={rerolled}
          onConfirm={handleConfirm}
          onReroll={handleReroll}
          onClose={() => setModalVisible(false)}
        />
      )}
    </SafeAreaView>
  );
};
