import { type ComponentRef, type Ref } from 'react';
import { View } from 'react-native';

import { styles } from '@/domains/archive/components/recap-capture/recap-capture.styles';
import { RecapSummary } from '@/domains/archive/components/recap-summary/recap-summary';
import { type RecapColor } from '@/domains/archive/utils/recap';

type RecapCaptureProps = {
  ref: Ref<ComponentRef<typeof View>>;
  month: number;
  colors: RecapColor[];
};

export const RecapCapture = ({ ref, month, colors }: RecapCaptureProps) => (
  <View ref={ref} collapsable={false} style={styles.capture}>
    <RecapSummary month={month} colors={colors} />
  </View>
);
