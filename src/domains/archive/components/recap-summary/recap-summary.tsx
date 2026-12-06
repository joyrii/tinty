import { Text, View } from 'react-native';

import { PaletteCard } from '@/domains/archive/components/palette-card/palette-card';
import { styles } from '@/domains/archive/components/recap-summary/recap-summary.styles';
import {
  getCountLabel,
  getHandLine,
  getRecapTitle,
} from '@/domains/archive/components/recap-summary/recap-summary-contents';
import {
  getMainHex,
  getMainTone,
  type RecapColor,
} from '@/domains/archive/utils/recap';
import { Character } from '@/shared/components/character/character';
import { type CharacterMotion } from '@/shared/components/character/character.motion';

type RecapSummaryProps = {
  month: number;
  colors: RecapColor[];
  motion?: CharacterMotion;
  onDayPress?: (dateKey: string) => void;
};

export const RecapSummary = ({
  month,
  colors,
  motion,
  onDayPress,
}: RecapSummaryProps) => (
  <View style={styles.summary}>
    <Character size="lg" color={getMainHex(colors)} motion={motion} />
    <Text style={styles.title}>{getRecapTitle(month, colors.length)}</Text>
    <Text style={styles.count}>{getCountLabel(colors.length)}</Text>
    <View style={styles.card}>
      <PaletteCard colors={colors} onDayPress={onDayPress} />
    </View>
    <Text style={styles.hand}>
      {getHandLine(colors.length, getMainTone(colors))}
    </Text>
  </View>
);
