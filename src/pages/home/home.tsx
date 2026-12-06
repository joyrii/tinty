import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThisWeek } from '@/domains/home/components/this-week/this-week';
import { TodayColorCard } from '@/domains/home/components/today-color-card/today-color-card';
import { type TodayColorCardState } from '@/domains/home/components/today-color-card/today-color-card.styles';
import { TodayColorModal } from '@/domains/home/components/today-color-modal/today-color-modal';
import { useRecord } from '@/domains/record/hooks/use-record';
import { useTodayColor } from '@/domains/today-color/hooks/use-today-color';
import {
  loadWeekColors,
  type TodayColor,
} from '@/domains/today-color/utils/today-color-storage';
import { styles } from '@/pages/home/home.styles';
import { TopAppBar } from '@/shared/components/top-app-bar/top-app-bar';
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

export const Home = () => {
  const router = useRouter();
  const today = new Date();
  const dateKey = toDateKey(today);

  const { todayColor, point, draw, reroll, confirm } = useTodayColor(dateKey);
  const { photos } = useRecord(dateKey);

  const [modalVisible, setModalVisible] = useState(false);

  const state = getCardState(todayColor, photos.length > 0);
  const weekColors = loadWeekColors(today);

  const handleCardPress = () => {
    if (state === 'closed') {
      draw();
      setModalVisible(true);
      return;
    }

    router.push('/record');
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
            photos={photos.map((photo) => photo.uri)}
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
