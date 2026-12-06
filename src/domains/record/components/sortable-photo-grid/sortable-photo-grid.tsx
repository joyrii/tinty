import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  type SharedValue,
  useSharedValue,
} from 'react-native-reanimated';

import {
  getGridStyles,
  getSlotStyles,
  styles,
} from '@/domains/record/components/sortable-photo-grid/sortable-photo-grid.styles';
import { useSortableTile } from '@/domains/record/components/sortable-photo-grid/use-sortable-tile';
import { type RecordPhoto } from '@/domains/record/utils/record-storage';
import { AddPhotoTile } from '@/shared/components/add-photo-tile/add-photo-tile';
import { PhotoTile } from '@/shared/components/photo-tile/photo-tile';

type SortablePhotoGridProps = {
  photos: RecordPhoto[];
  tileSize: number;
  onPress: (uri: string) => void;
  onRemove: (uri: string) => void;
  onAdd: () => void;
  onReorder: (uris: string[]) => void;
};

type SortableTileProps = {
  photo: RecordPhoto;
  index: number;
  size: number;
  order: SharedValue<string[]>;
  onPress: (uri: string) => void;
  onRemove: (uri: string) => void;
  onDrop: (uris: string[]) => void;
};

const SortableTile = ({
  photo,
  index,
  size,
  order,
  onPress,
  onRemove,
  onDrop,
}: SortableTileProps) => {
  const [lifted, setLifted] = useState(false);
  const { pan, tileStyle } = useSortableTile({
    uri: photo.uri,
    size,
    order,
    onDrop,
    onLift: setLifted,
  });

  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[styles.tile, lifted && styles.lifted, tileStyle]}>
        <PhotoTile
          uri={photo.uri}
          order={index + 1}
          hasMemo={photo.memo.length > 0}
          size={size}
          onPress={() => onPress(photo.uri)}
          onRemove={() => onRemove(photo.uri)}
        />
      </Animated.View>
    </GestureDetector>
  );
};

export const SortablePhotoGrid = ({
  photos,
  tileSize,
  onPress,
  onRemove,
  onAdd,
  onReorder,
}: SortablePhotoGridProps) => {
  const order = useSharedValue(photos.map((photo) => photo.uri));

  useEffect(() => {
    order.set(photos.map((photo) => photo.uri));
  }, [order, photos]);

  return (
    <View style={getGridStyles(photos.length + 1, tileSize)}>
      {photos.map((photo, index) => (
        <SortableTile
          key={photo.uri}
          photo={photo}
          index={index}
          size={tileSize}
          order={order}
          onPress={onPress}
          onRemove={onRemove}
          onDrop={onReorder}
        />
      ))}

      <View style={[styles.tile, getSlotStyles(photos.length, tileSize)]}>
        <AddPhotoTile size={tileSize} onPress={onAdd} />
      </View>
    </View>
  );
};
