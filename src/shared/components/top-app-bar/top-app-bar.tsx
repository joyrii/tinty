import { useRouter } from 'expo-router';
import { ReactNode } from 'react';
import { Text, View } from 'react-native';

import { BackIcon, CloseIcon } from '@/shared/assets/icons';
import { IconButton } from '@/shared/components/icon-button/icon-button';
import {
  styles,
  TopAppBarType,
} from '@/shared/components/top-app-bar/top-app-bar.styles';

type TopAppBarProps = {
  title: string;
  type?: TopAppBarType;
  onBack?: () => void;
  onClose?: () => void;
  action?: ReactNode;
};

export const TopAppBar = ({
  title,
  type = 'large',
  onBack,
  onClose,
  action,
}: TopAppBarProps) => {
  const router = useRouter();

  if (type === 'large') {
    return (
      <View style={[styles.base, styles.large]}>
        <Text
          style={styles.largeTitle}
          numberOfLines={1}
          accessibilityRole="header"
        >
          {title}
        </Text>
        {action}
      </View>
    );
  }

  return (
    <View style={[styles.base, styles.compact]}>
      <View style={styles.side}>
        {type === 'back' && (
          <IconButton
            icon={BackIcon}
            accessibilityLabel="뒤로 가기"
            onPress={onBack ?? router.back}
          />
        )}
      </View>

      <Text style={styles.title} numberOfLines={1} accessibilityRole="header">
        {title}
      </Text>

      <View style={styles.side}>
        {type === 'close' && (
          <IconButton
            icon={CloseIcon}
            accessibilityLabel="닫기"
            onPress={onClose ?? router.back}
          />
        )}
        {type === 'back' && action}
      </View>
    </View>
  );
};
