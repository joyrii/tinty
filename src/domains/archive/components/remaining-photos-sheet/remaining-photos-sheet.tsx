import { Image as Photo, ScrollView, Text, View } from 'react-native';

import { styles } from '@/domains/archive/components/remaining-photos-sheet/remaining-photos-sheet.styles';
import {
  contents,
  getCount,
} from '@/domains/archive/components/remaining-photos-sheet/remaining-photos-sheet-contents';
import { BottomSheet } from '@/shared/components/bottom-sheet/bottom-sheet';
import { Button } from '@/shared/components/button/button';
import { type Point } from '@/shared/styles/tokens';

type RemainingPhotosSheetProps = {
  visible: boolean;
  photos: string[];
  point: Point;
  onRemake: () => void;
  onClose: () => void;
};

export const RemainingPhotosSheet = ({
  visible,
  photos,
  point,
  onRemake,
  onClose,
}: RemainingPhotosSheetProps) => (
  <BottomSheet visible={visible} onClose={onClose}>
    <View style={styles.content}>
      <View style={styles.head}>
        <Text style={styles.title} accessibilityRole="header">
          {contents.title}
        </Text>
        <Text style={styles.count}>{getCount(photos.length)}</Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.photos}
      >
        {photos.map((uri) => (
          <Photo key={uri} source={{ uri }} style={styles.photo} />
        ))}
      </ScrollView>

      <Text style={styles.note}>{contents.note}</Text>

      <Button
        label={contents.remake}
        variant="secondary"
        size="lg"
        point={point}
        onPress={onRemake}
        style={styles.button}
      />
    </View>
  </BottomSheet>
);
