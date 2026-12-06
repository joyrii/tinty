import { Text, View } from 'react-native';

import { days } from '@/domains/home/components/this-week/this-week.days';
import {
  getDayTextStyles,
  styles,
} from '@/domains/home/components/this-week/this-week.styles';
import { Swatch } from '@/shared/components/swatch/swatch';
import { Point } from '@/shared/styles/tokens';

type ThisWeekProps = {
  colors: (string | undefined)[];
  todayIndex: number;
  point: Point;
};

export const ThisWeek = ({ colors, todayIndex, point }: ThisWeekProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>이번 주</Text>

      <View style={styles.days}>
        {days.map((day, index) => {
          const isToday = index === todayIndex;

          return (
            <View key={day} style={styles.day}>
              <Swatch color={colors[index]} selected={isToday} />

              <Text style={getDayTextStyles(isToday, point)}>{day}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
};
