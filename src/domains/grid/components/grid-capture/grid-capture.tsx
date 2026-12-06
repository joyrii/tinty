import { type ComponentRef, type Ref } from 'react';
import { View } from 'react-native';

import {
  CAPTURE_WIDTH,
  styles,
} from '@/domains/grid/components/grid-capture/grid-capture.styles';
import { GridPreview } from '@/domains/grid/components/grid-preview/grid-preview';
import { type GridSettings } from '@/domains/record/utils/record-storage';
import { type Point } from '@/shared/styles/tokens';

type GridCaptureProps = {
  ref: Ref<ComponentRef<typeof View>>;
  photos: string[];
  settings: GridSettings;
  point: Point;
};

export const GridCapture = ({
  ref,
  photos,
  settings,
  point,
}: GridCaptureProps) => (
  <View ref={ref} collapsable={false} style={styles.capture}>
    <GridPreview
      photos={photos}
      layout={settings.layout}
      border={settings.border}
      point={point}
      width={CAPTURE_WIDTH}
    />
  </View>
);
