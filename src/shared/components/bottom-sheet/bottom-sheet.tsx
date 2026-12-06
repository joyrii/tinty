import { type ReactNode } from 'react';
import { KeyboardAvoidingView, Modal, Pressable, View } from 'react-native';
import {
  GestureDetector,
  GestureHandlerRootView,
} from 'react-native-gesture-handler';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  getInsetStyles,
  styles,
} from '@/shared/components/bottom-sheet/bottom-sheet.styles';
import { useBottomSheetMotion } from '@/shared/components/bottom-sheet/use-bottom-sheet-motion';

type BottomSheetProps = {
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
};

export const BottomSheet = ({
  visible,
  onClose,
  children,
}: BottomSheetProps) => {
  const insets = useSafeAreaInsets();
  const { pan, sheetStyle, open, close } = useBottomSheetMotion(onClose);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      navigationBarTranslucent
      onShow={open}
      onRequestClose={close}
    >
      <GestureHandlerRootView style={styles.root}>
        <KeyboardAvoidingView style={styles.overlay} behavior="padding">
          <Pressable
            style={styles.backdrop}
            onPress={close}
            accessibilityLabel="닫기"
          />

          <Animated.View
            style={[styles.sheet, getInsetStyles(insets.bottom), sheetStyle]}
            accessibilityViewIsModal
          >
            <GestureDetector gesture={pan}>
              <View style={styles.handleArea}>
                <View style={styles.handle} />
              </View>
            </GestureDetector>
            {children}
          </Animated.View>
        </KeyboardAvoidingView>
      </GestureHandlerRootView>
    </Modal>
  );
};
