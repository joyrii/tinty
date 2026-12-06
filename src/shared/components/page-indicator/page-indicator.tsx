import { View } from 'react-native';
import Animated, { LinearTransition } from 'react-native-reanimated';

import {
  getDotStyles,
  styles,
} from '@/shared/components/page-indicator/page-indicator.styles';
import { brandPoint, motion, type Point } from '@/shared/styles/tokens';

type PageIndicatorProps = {
  count: number;
  index: number;
  point?: Point;
};

export const PageIndicator = ({
  count,
  index,
  point = brandPoint,
}: PageIndicatorProps) => (
  <View style={styles.indicator}>
    {Array.from({ length: count }, (_, dotIndex) => (
      <Animated.View
        key={dotIndex}
        layout={LinearTransition.duration(motion.base)}
        style={[styles.dot, getDotStyles(dotIndex === index, point)]}
      />
    ))}
  </View>
);
