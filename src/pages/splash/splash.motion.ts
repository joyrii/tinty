import { Keyframe } from 'react-native-reanimated';

import { motion } from '@/shared/styles/tokens';

export const splashMotion = {
  total: 1800,
  letterDelay: 30,
  rise: 4,
};

export const getLetterEntering = (index: number) =>
  new Keyframe({
    0: { opacity: 0, transform: [{ translateY: splashMotion.rise }] },
    100: { opacity: 1, transform: [{ translateY: 0 }] },
  })
    .duration(motion.base)
    .delay(index * splashMotion.letterDelay);
