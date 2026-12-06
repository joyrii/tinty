import { Image, View } from 'react-native';

import { GridMark } from '@/domains/grid/components/grid-mark/grid-mark';
import {
  getCanvasStyles,
  getEmptyCellStyles,
  getGridMarkTone,
  getMarkHeight,
  getMarkPosition,
  getRowStyles,
  styles,
} from '@/domains/grid/components/grid-preview/grid-preview.styles';
import { type GridBorder } from '@/domains/grid/utils/grid-border';
import { type GridLayout, gridSizes } from '@/domains/grid/utils/grid-layout';
import { type Point } from '@/shared/styles/tokens';

type GridPreviewProps = {
  photos: string[];
  layout: GridLayout;
  border: GridBorder;
  point: Point;
  width: number;
};

export const GridPreview = ({
  photos,
  layout,
  border,
  point,
  width,
}: GridPreviewProps) => {
  const { columns, rows } = gridSizes[layout];

  return (
    <View style={[styles.canvas, getCanvasStyles(width, border, point)]}>
      {Array.from({ length: rows }, (_, row) => (
        <View key={row} style={[styles.row, getRowStyles(width, border)]}>
          {Array.from({ length: columns }, (_, column) => {
            const uri = photos[row * columns + column];

            return (
              <View
                key={column}
                style={[styles.cell, getEmptyCellStyles(point)]}
              >
                {uri && (
                  <Image
                    source={{ uri }}
                    style={styles.photo}
                    resizeMode="cover"
                  />
                )}
              </View>
            );
          })}
        </View>
      ))}

      <View style={[styles.mark, getMarkPosition(width, border)]}>
        <GridMark
          height={getMarkHeight(width)}
          tone={getGridMarkTone(border, point)}
        />
      </View>
    </View>
  );
};
