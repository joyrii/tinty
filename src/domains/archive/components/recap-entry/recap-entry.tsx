import { Pressable, Text, View } from 'react-native';

import {
  ARROW_SIZE,
  getPressedStyles,
  styles,
} from '@/domains/archive/components/recap-entry/recap-entry.styles';
import {
  getEntryCaption,
  getEntryTitle,
} from '@/domains/archive/components/recap-entry/recap-entry-contents';
import { ChevronRightIcon } from '@/shared/assets/icons';
import { Character } from '@/shared/components/character/character';
import { color } from '@/shared/styles/tokens';

type RecapEntryProps = {
  month: number;
  count: number;
  hex?: string;
  onPress: () => void;
};

export const RecapEntry = ({ month, count, hex, onPress }: RecapEntryProps) => (
  <Pressable
    onPress={onPress}
    accessibilityRole="button"
    style={({ pressed }) => [styles.entry, getPressedStyles(pressed)]}
  >
    <Character size="sm" color={hex} />
    <View style={styles.text}>
      <Text style={styles.title}>{getEntryTitle(month)}</Text>
      <Text style={styles.caption}>{getEntryCaption(count)}</Text>
    </View>
    <ChevronRightIcon
      width={ARROW_SIZE}
      height={ARROW_SIZE}
      color={color.icon.secondary}
    />
  </Pressable>
);
