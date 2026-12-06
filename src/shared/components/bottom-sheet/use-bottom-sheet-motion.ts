import { useWindowDimensions } from 'react-native';
import { usePanGesture } from 'react-native-gesture-handler';
import {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { sheetMotion } from '@/shared/components/bottom-sheet/bottom-sheet.motion';

export const useBottomSheetMotion = (onClose: () => void) => {
  const { height } = useWindowDimensions();
  const translateY = useSharedValue(height);

  const open = () => {
    translateY.set(
      withTiming(0, {
        duration: sheetMotion.openDuration,
        easing: Easing.out(Easing.cubic),
      }),
    );
  };

  const close = () => {
    'worklet';
    translateY.set(
      withTiming(
        height,
        { duration: sheetMotion.closeDuration },
        (finished) => {
          if (finished) scheduleOnRN(onClose);
        },
      ),
    );
  };

  const pan = usePanGesture({
    onUpdate: (event) => {
      translateY.set(Math.max(0, event.translationY));
    },
    onDeactivate: (event) => {
      const shouldClose =
        event.translationY > sheetMotion.closeDistance ||
        event.velocityY > sheetMotion.closeVelocity;

      if (shouldClose) {
        close();
        return;
      }

      translateY.set(withSpring(0));
    },
  });

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.get() }],
  }));

  return { pan, sheetStyle, open, close };
};
