import { useRouter } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ArchiveEmpty } from '@/domains/archive/components/archive-empty/archive-empty';
import { Day } from '@/domains/archive/components/day/day';
import { RecapEntry } from '@/domains/archive/components/recap-entry/recap-entry';
import {
  type ArchiveDay,
  useArchiveMonth,
} from '@/domains/archive/hooks/use-archive-month';
import { getDayState } from '@/domains/archive/utils/calendar';
import { getMainHex } from '@/domains/archive/utils/recap';
import {
  getNavStyles,
  getWeekdayStyles,
  styles,
} from '@/pages/archive/archive.styles';
import { contents, weekdays } from '@/pages/archive/archive-contents';
import { BackIcon, ChevronRightIcon } from '@/shared/assets/icons';
import { IconButton } from '@/shared/components/icon-button/icon-button';
import { TopAppBar } from '@/shared/components/top-app-bar/top-app-bar';
import { formatYearMonth } from '@/shared/utils/date';

export const Archive = () => {
  const router = useRouter();
  const {
    month,
    weeks,
    monthKey,
    colors,
    point,
    todayKey,
    canGoPrev,
    canGoNext,
    goPrev,
    goNext,
  } = useArchiveMonth();

  const isEmptyStart = colors.length === 0 && !canGoPrev;

  const getDayPress = (day: ArchiveDay) => {
    if (day.dateKey > todayKey) return undefined;
    if (day.dateKey === todayKey && !day.color) {
      return () => router.navigate('/today');
    }
    return () =>
      router.push({ pathname: '/day/[date]', params: { date: day.dateKey } });
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <TopAppBar title={contents.title} />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.monthNav}>
          <IconButton
            icon={BackIcon}
            accessibilityLabel={contents.prevMonth}
            size="sm"
            disabled={!canGoPrev}
            onPress={goPrev}
            style={getNavStyles(canGoPrev)}
          />
          <Text style={styles.monthTitle}>{formatYearMonth(month)}</Text>
          <IconButton
            icon={ChevronRightIcon}
            accessibilityLabel={contents.nextMonth}
            size="sm"
            disabled={!canGoNext}
            onPress={goNext}
            style={getNavStyles(canGoNext)}
          />
        </View>

        <View style={styles.weekdays}>
          {weekdays.map((weekday, index) => (
            <Text
              key={weekday}
              style={[styles.weekday, getWeekdayStyles(index)]}
            >
              {weekday}
            </Text>
          ))}
        </View>

        <View style={styles.calendar}>
          {weeks.map((week, weekIndex) => (
            <View key={weekIndex} style={styles.week}>
              {week.map((day, dayIndex) => {
                if (!day) {
                  return (
                    <Day key={dayIndex} day={0} state="outside" point={point} />
                  );
                }

                return (
                  <Day
                    key={day.dateKey}
                    day={day.date.getDate()}
                    state={getDayState(day.dateKey, todayKey, !!day.color)}
                    color={day.color}
                    point={point}
                    onPress={getDayPress(day)}
                  />
                );
              })}
            </View>
          ))}
        </View>

        {isEmptyStart && (
          <View style={styles.empty}>
            <ArchiveEmpty
              point={point}
              onPress={() => router.navigate('/today')}
            />
          </View>
        )}

        {colors.length > 0 && (
          <View style={styles.recap}>
            <RecapEntry
              month={month.getMonth() + 1}
              count={colors.length}
              hex={getMainHex(colors)}
              onPress={() =>
                router.push({
                  pathname: '/recap/[month]',
                  params: { month: monthKey },
                })
              }
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};
