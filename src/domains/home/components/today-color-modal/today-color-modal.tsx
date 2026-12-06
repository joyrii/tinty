import { Modal, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  getCircleStyles,
  getToastStyles,
  styles,
} from '@/domains/home/components/today-color-modal/today-color-modal.styles';
import {
  CONFIRM_LABEL,
  contents,
  REROLL_CONFIRM_TOAST,
} from '@/domains/home/components/today-color-modal/today-color-modal-contents';
import { ShuffleIcon } from '@/shared/assets/icons';
import { Button } from '@/shared/components/button/button';
import { Character } from '@/shared/components/character/character';
import { Toast } from '@/shared/components/toast/toast';
import { useToast } from '@/shared/components/toast/use-toast';
import { makePoint } from '@/shared/styles/tokens';
import { formatMonthDay } from '@/shared/utils/date';

type TodayColorModalProps = {
  visible: boolean;
  color: string;
  rerolled: boolean;
  onConfirm: () => void;
  onReroll: () => void;
  onClose: () => void;
};

export const TodayColorModal = ({
  visible,
  color,
  rerolled,
  onConfirm,
  onReroll,
  onClose,
}: TodayColorModalProps) => {
  const insets = useSafeAreaInsets();
  const toast = useToast();

  const point = makePoint(color);
  const content = rerolled ? contents.rerolled : contents.first;

  const handleReroll = () => {
    if (!toast.message) {
      toast.show(REROLL_CONFIRM_TOAST);
      return;
    }

    toast.hide();
    onReroll();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Pressable
          style={styles.backdrop}
          onPress={onClose}
          accessibilityLabel="닫기"
        />

        <View style={styles.modal} accessibilityViewIsModal>
          <Text style={styles.eyebrow}>
            {content.eyebrow(formatMonthDay(new Date()))}
          </Text>

          <View style={styles.stage}>
            <View style={[styles.circle, getCircleStyles(color)]} />

            <View style={styles.character}>
              <Character key={color} color={color} motion="bounce" />
            </View>
          </View>

          <Text style={styles.hand}>{content.hand}</Text>

          <Button
            label={CONFIRM_LABEL}
            size="lg"
            point={point}
            onPress={onConfirm}
            style={styles.confirm}
          />
          <Button
            label={content.reroll}
            variant="ghost"
            size="md"
            icon={ShuffleIcon}
            point={point}
            disabled={rerolled}
            onPress={handleReroll}
            style={styles.reroll}
          />

          <Text style={styles.hint}>{content.hint}</Text>
        </View>

        {toast.message && (
          <Toast
            message={toast.message}
            style={[styles.toast, getToastStyles(insets.bottom)]}
          />
        )}
      </View>
    </Modal>
  );
};
