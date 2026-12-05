import { Modal, Pressable, Text, View } from 'react-native';

import { Button } from '@/shared/components/button/button';
import {
  confirmVariants,
  DialogType,
  styles,
} from '@/shared/components/dialog/dialog.styles';
import { brandPoint, Point } from '@/shared/styles/tokens';

type DialogProps = {
  visible: boolean;
  title: string;
  body?: string;
  type?: DialogType;
  confirmLabel: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  point?: Point;
};

export const Dialog = ({
  visible,
  title,
  body,
  type = 'confirm',
  confirmLabel,
  cancelLabel = '취소',
  onConfirm,
  onCancel,
  point = brandPoint,
}: DialogProps) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <Pressable
          style={styles.backdrop}
          onPress={onCancel}
          accessibilityLabel={cancelLabel}
        />

        <View style={styles.dialog} accessibilityViewIsModal>
          <Text style={styles.title} accessibilityRole="header">
            {title}
          </Text>

          {body ? <Text style={styles.body}>{body}</Text> : null}

          <View style={styles.actions}>
            <Button
              label={cancelLabel}
              variant="ghost"
              size="md"
              point={point}
              onPress={onCancel}
            />
            <Button
              label={confirmLabel}
              variant={confirmVariants[type]}
              size="md"
              point={point}
              onPress={onConfirm}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};
