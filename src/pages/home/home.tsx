import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThisWeek } from '@/domains/home/components/this-week/this-week';
import { TodayColorCard } from '@/domains/home/components/today-color-card/today-color-card';
import { type TodayColorCardState } from '@/domains/home/components/today-color-card/today-color-card.styles';
import { TodayColorModal } from '@/domains/home/components/today-color-modal/today-color-modal';
import { useTodayColor } from '@/domains/today-color/hooks/use-today-color';
import {
  loadWeekColors,
  type TodayColor,
} from '@/domains/today-color/utils/today-color-storage';
import { styles } from '@/pages/home/home.styles';
import { TopAppBar } from '@/shared/components/top-app-bar/top-app-bar';
import { brandPoint, makePoint } from '@/shared/styles/tokens';
import {
  formatFullDate,
  getWeekdayIndex,
  toDateKey,
} from '@/shared/utils/date';

const getCardState = (
  todayColor: TodayColor | undefined,
  recorded: boolean,
): TodayColorCardState => {
  if (!todayColor?.confirmed) return 'closed';
  if (recorded) return 'recorded';
  return 'unrecorded';
};

const getTodayPoint = (todayColor: TodayColor | undefined) => {
  if (!todayColor?.confirmed) return brandPoint;
  return makePoint(todayColor.hex);
};

export const Home = () => {
  const today = new Date();
  const { todayColor, draw, reroll, confirm } = useTodayColor(toDateKey(today));

  const [modalVisible, setModalVisible] = useState(false);
  const [recorded, setRecorded] = useState(false);

  const state = getCardState(todayColor, recorded);
  const point = getTodayPoint(todayColor);
  const weekColors = loadWeekColors(today);

  const handleCardPress = () => {
    if (state === 'closed') {
      draw();
      setModalVisible(true);
      return;
    }

    if (state === 'unrecorded') setRecorded(true);
  };

  const handleConfirm = () => {
    confirm();
    setModalVisible(false);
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

        <ThisWeek
          colors={weekColors}
          todayIndex={getWeekdayIndex(today)}
          point={point}
        />
      </ScrollView>

      {todayColor && (
        <TodayColorModal
          visible={modalVisible}
          color={todayColor.hex}
          rerolled={todayColor.rerolled}
          onConfirm={handleConfirm}
          onReroll={reroll}
          onClose={() => setModalVisible(false)}
        />
      )}
    </SafeAreaView>
  );
};
