import { View } from 'react-native';

import { paletteRows } from '@/domains/onboarding/components/onboarding-art/onboarding-art.palette';
import {
  getPaletteDotStyles,
  PHOTO_SIZE,
  styles,
  sunny,
} from '@/domains/onboarding/components/onboarding-art/onboarding-art.styles';
import { PhotoPlaceholder } from '@/domains/onboarding/components/photo-placeholder/photo-placeholder';
import { Character } from '@/shared/components/character/character';

type OnboardingArtProps = {
  step: number;
};

export const OnboardingArt = ({ step }: OnboardingArtProps) => {
  if (step === 0) {
    return (
      <View style={styles.art}>
        <View style={styles.softCircle} />
        <View style={styles.dailyCircle} />
        <View style={styles.tintedCharacter}>
          <Character size="lg" color={sunny.daily} motion="idle" />
        </View>
      </View>
    );
  }

  if (step === 1) {
    return (
      <View style={styles.art}>
        <View style={styles.photoSunset}>
          <PhotoPlaceholder tone="sunset" size={PHOTO_SIZE} />
        </View>
        <View style={styles.photoSea}>
          <PhotoPlaceholder tone="sea" size={PHOTO_SIZE} />
        </View>
        <View style={styles.photoLeaf}>
          <PhotoPlaceholder tone="leaf" size={PHOTO_SIZE} />
        </View>
        <View style={styles.photoCharacter}>
          <Character size="md" />
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.art, styles.palette]}>
      {paletteRows.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.paletteRow}>
          {row.map((hex, cellIndex) => (
            <View key={cellIndex} style={styles.paletteCell}>
              <View style={getPaletteDotStyles(hex)} />
            </View>
          ))}
        </View>
      ))}
    </View>
  );
};
