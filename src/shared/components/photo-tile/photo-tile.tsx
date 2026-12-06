import { Image, Pressable, Text, View } from 'react-native';

import { CloseIcon, MemoIcon } from '@/shared/assets/icons';
import {
  BADGE_ICON_SIZE,
  DEFAULT_TILE_SIZE,
  getSizeStyles,
  styles,
} from '@/shared/components/photo-tile/photo-tile.styles';
import { color } from '@/shared/styles/tokens';

type PhotoTileProps = {
  uri: string;
  order: number;
  hasMemo?: boolean;
  size?: number;
  onPress: () => void;
  onRemove: () => void;
};

export const PhotoTile = ({
  uri,
  order,
  hasMemo = false,
  size = DEFAULT_TILE_SIZE,
  onPress,
  onRemove,
}: PhotoTileProps) => (
  <Pressable
    style={[styles.tile, getSizeStyles(size)]}
    onPress={onPress}
    accessibilityLabel={`사진 ${order}, 눌러서 메모 남기기`}
  >
    {({ pressed }) => (
      <>
        <Image source={{ uri }} style={styles.photo} />
        {pressed && <View style={styles.pressed} />}

        <View style={[styles.badge, styles.order]}>
          <Text style={styles.orderText}>{order}</Text>
        </View>

        <Pressable
          style={[styles.badge, styles.remove]}
          onPress={onRemove}
          hitSlop={8}
          accessibilityLabel={`사진 ${order} 빼기`}
        >
          <CloseIcon
            width={BADGE_ICON_SIZE}
            height={BADGE_ICON_SIZE}
            color={color.text.inverse}
          />
        </Pressable>

        {hasMemo && (
          <View style={[styles.badge, styles.memo]}>
            <MemoIcon
              width={BADGE_ICON_SIZE}
              height={BADGE_ICON_SIZE}
              color={color.text.inverse}
            />
          </View>
        )}
      </>
    )}
  </Pressable>
);
