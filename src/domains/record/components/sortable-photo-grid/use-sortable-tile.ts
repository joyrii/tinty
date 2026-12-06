import { usePanGesture } from 'react-native-gesture-handler';
import {
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { sortMotion } from '@/domains/record/components/sortable-photo-grid/sortable-photo-grid.motion';
import {
  COLUMNS,
  GAP,
  getSlot,
} from '@/domains/record/components/sortable-photo-grid/sortable-photo-grid.styles';

const clamp = (value: number, min: number, max: number) => {
  'worklet';
  return Math.min(Math.max(value, min), max);
};

const move = (order: string[], from: number, to: number) => {
  'worklet';
  const next = [...order];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
};

type SortableTileOptions = {
  uri: string;
  size: number;
  order: SharedValue<string[]>;
  onDrop: (uris: string[]) => void;
  onLift: (lifted: boolean) => void;
};

export const useSortableTile = ({
  uri,
  size,
  order,
  onDrop,
  onLift,
}: SortableTileOptions) => {
  const dragging = useSharedValue(false);
  const x = useSharedValue(0);
  const y = useSharedValue(0);
  const startX = useSharedValue(0);
  const startY = useSharedValue(0);

  const pan = usePanGesture({
    activateAfterLongPress: sortMotion.longPress,
    onActivate: () => {
      const slot = getSlot(order.get().indexOf(uri), size);
      startX.set(slot.x);
      startY.set(slot.y);
      x.set(slot.x);
      y.set(slot.y);
      dragging.set(true);
      scheduleOnRN(onLift, true);
    },
    onUpdate: (event) => {
      x.set(startX.get() + event.translationX);
      y.set(startY.get() + event.translationY);

      const current = order.get();
      const rows = Math.ceil(current.length / COLUMNS);
      const column = clamp(Math.round(x.get() / (size + GAP)), 0, COLUMNS - 1);
      const row = clamp(Math.round(y.get() / (size + GAP)), 0, rows - 1);
      const from = current.indexOf(uri);
      const to = clamp(row * COLUMNS + column, 0, current.length - 1);

      if (from !== to) order.set(move(current, from, to));
    },
    onDeactivate: () => {
      dragging.set(false);
      scheduleOnRN(onLift, false);
      scheduleOnRN(onDrop, order.get());
    },
  });

  const tileStyle = useAnimatedStyle(() => {
    if (dragging.get()) {
      return {
        zIndex: 1,
        transform: [
          { translateX: x.get() },
          { translateY: y.get() },
          { scale: withTiming(sortMotion.liftScale) },
        ],
      };
    }

    const slot = getSlot(order.get().indexOf(uri), size);
    const timing = { duration: sortMotion.duration };

    return {
      zIndex: 0,
      transform: [
        { translateX: withTiming(slot.x, timing) },
        { translateY: withTiming(slot.y, timing) },
        { scale: withTiming(1, timing) },
      ],
    };
  });

  return { pan, tileStyle };
};
