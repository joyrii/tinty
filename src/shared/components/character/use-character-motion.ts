import { useEffect, useEffectEvent } from 'react';
import {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import {
  bounce,
  type CharacterMotion,
  idle,
} from '@/shared/components/character/character.motion';

const up = (y: number, duration: number) =>
  withTiming(-y, { duration, easing: Easing.out(Easing.quad) });
const down = (duration: number) =>
  withTiming(0, { duration, easing: Easing.in(Easing.quad) });
const squash = (value: number, delay: number) =>
  withSequence(
    withDelay(delay, withTiming(value, { duration: bounce.squash / 2 })),
    withTiming(1, { duration: bounce.squash / 2 }),
  );

export const useCharacterMotion = (
  motion?: CharacterMotion,
  onMotionEnd?: () => void,
) => {
  const reduceMotion = useReducedMotion();
  const progress = useSharedValue(0);
  const translateY = useSharedValue(0);
  const scaleX = useSharedValue(1);
  const scaleY = useSharedValue(1);

  const handleEnd = useEffectEvent(() => onMotionEnd?.());

  useEffect(() => {
    if (!motion) return;

    if (reduceMotion) {
      if (motion === 'bounce') handleEnd();
      return;
    }

    if (motion === 'idle') {
      progress.value = withRepeat(
        withTiming(1, { duration: idle.duration, easing: Easing.linear }),
        -1,
      );
    }

    if (motion === 'bounce') {
      const [first, second] = bounce.hops;
      const firstLanding = first.rise + first.fall;
      const secondLanding = second.rise + second.fall;

      translateY.value = withSequence(
        up(first.height, first.rise),
        down(first.fall),
        withDelay(bounce.squash, up(second.height, second.rise)),
        down(second.fall),
      );
      scaleX.value = withSequence(
        squash(first.squashX, firstLanding),
        squash(second.squashX, secondLanding),
      );
      scaleY.value = withSequence(
        squash(first.squashY, firstLanding),
        squash(second.squashY, secondLanding),
      );
    }

    const timer =
      motion === 'bounce'
        ? setTimeout(() => handleEnd(), bounce.duration)
        : undefined;

    return () => {
      clearTimeout(timer);
      [progress, translateY, scaleX, scaleY].forEach(cancelAnimation);
      progress.value = 0;
      translateY.value = 0;
      scaleX.value = 1;
      scaleY.value = 1;
    };
  }, [motion, reduceMotion, progress, translateY, scaleX, scaleY]);

  return useAnimatedStyle(() => {
    const wave = Math.sin(progress.value * Math.PI * 2);
    const stretch = idle.stretch * (1 - Math.cos(progress.value * Math.PI * 2));

    return {
      transform: [
        { translateY: translateY.value },
        { rotate: `${idle.tilt * wave}deg` },
        { scaleX: scaleX.value + stretch },
        { scaleY: scaleY.value - stretch },
      ],
    };
  });
};
