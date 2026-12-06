import { Pressable, Text } from 'react-native';

import { PlusIcon } from '@/shared/assets/icons';
import {
  DEFAULT_TILE_SIZE,
  getPressedStyles,
  getSizeStyles,
  ICON_SIZE,
  styles,
} from '@/shared/components/add-photo-tile/add-photo-tile.styles';
import { color } from '@/shared/styles/tokens';

type AddPhotoTileProps = {
  size?: number;
  onPress: () => void;
};

export const AddPhotoTile = ({
  size = DEFAULT_TILE_SIZE,
  onPress,
}: AddPhotoTileProps) => (
  <Pressable
    style={({ pressed }) => [
      styles.tile,
      getSizeStyles(size),
      getPressedStyles(pressed),
    ]}
    onPress={onPress}
    accessibilityLabel="사진 추가"
  >
    <PlusIcon
      width={ICON_SIZE}
      height={ICON_SIZE}
      color={color.icon.secondary}
    />
    <Text style={styles.label}>사진 추가</Text>
  </Pressable>
);
