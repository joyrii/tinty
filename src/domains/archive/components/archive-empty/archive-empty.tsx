import { Text, View } from 'react-native';

import { styles } from '@/domains/archive/components/archive-empty/archive-empty.styles';
import { contents } from '@/domains/archive/components/archive-empty/archive-empty-contents';
import { Button } from '@/shared/components/button/button';
import { Character } from '@/shared/components/character/character';
import { type Point } from '@/shared/styles/tokens';

type ArchiveEmptyProps = {
  point: Point;
  onPress: () => void;
};

export const ArchiveEmpty = ({ point, onPress }: ArchiveEmptyProps) => (
  <View style={styles.card}>
    <Character size="md" />
    <Text style={styles.title}>{contents.title}</Text>
    <Text style={styles.body}>{contents.body}</Text>
    <Button
      label={contents.button}
      variant="ghost"
      size="md"
      point={point}
      onPress={onPress}
      style={styles.button}
    />
  </View>
);
