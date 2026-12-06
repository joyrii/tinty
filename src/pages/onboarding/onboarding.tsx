import { useRouter } from 'expo-router';
import { type ComponentRef, useRef, useState } from 'react';
import {
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  ScrollView,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { OnboardingArt } from '@/domains/onboarding/components/onboarding-art/onboarding-art';
import { saveOnboardingDone } from '@/domains/onboarding/utils/onboarding-storage';
import {
  getSkipStyles,
  getSlideStyles,
  styles,
} from '@/pages/onboarding/onboarding.styles';
import {
  contents,
  getNextLabel,
  slides,
} from '@/pages/onboarding/onboarding-contents';
import { Button } from '@/shared/components/button/button';
import { PageIndicator } from '@/shared/components/page-indicator/page-indicator';

const LAST_STEP = slides.length - 1;

export const Onboarding = () => {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const [step, setStep] = useState(0);
  const isLast = step === LAST_STEP;

  const finish = () => {
    saveOnboardingDone();
    router.replace('/today');
  };

  const next = () => {
    if (isLast) return finish();
    scrollRef.current?.scrollTo({ x: width * (step + 1) });
    setStep(step + 1);
  };

  const handleScrollEnd = (event: NativeSyntheticEvent<NativeScrollEvent>) =>
    setStep(Math.round(event.nativeEvent.contentOffset.x / width));

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <View style={[styles.header, getSkipStyles(isLast)]}>
        <Button
          label={contents.skip}
          variant="ghost"
          size="sm"
          disabled={isLast}
          onPress={finish}
        />
      </View>

      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScrollEnd}
      >
        {slides.map((slide, index) => (
          <View key={slide.title} style={[styles.slide, getSlideStyles(width)]}>
            <OnboardingArt step={index} />
            <Text style={styles.title}>{slide.title}</Text>
            <Text style={styles.body}>{slide.body}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <PageIndicator count={slides.length} index={step} />
        <Button
          label={getNextLabel(isLast)}
          size="lg"
          onPress={next}
          style={styles.next}
        />
      </View>
    </SafeAreaView>
  );
};
