import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { loadOnboardingDone } from '@/domains/onboarding/utils/onboarding-storage';
import { getLetterEntering, splashMotion } from '@/pages/splash/splash.motion';
import { styles } from '@/pages/splash/splash.styles';
import { contents } from '@/pages/splash/splash-contents';
import { Character } from '@/shared/components/character/character';
import { Wordmark } from '@/shared/components/wordmark/wordmark';
import { color } from '@/shared/styles/tokens';

const letters = contents.tagline.split('');

export const Splash = () => {
  useEffect(() => {
    const nextRoute = loadOnboardingDone() ? '/today' : '/onboarding';
    const timer = setTimeout(
      () => router.replace(nextRoute),
      splashMotion.total,
    );
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />

      <View style={styles.logo}>
        <Wordmark />
        <View style={styles.dot}>
          <Character size="sm" color={color.brand.dot} motion="bounce" />
        </View>
      </View>

      <View style={styles.tagline} accessibilityLabel={contents.tagline}>
        {letters.map((letter, index) => (
          <Animated.Text
            key={index}
            entering={getLetterEntering(index)}
            style={styles.letter}
          >
            {letter}
          </Animated.Text>
        ))}
      </View>
    </View>
  );
};
