import { Pressable, View } from 'react-native';

import {
  getOptionStyles,
  getPreviewStyles,
  styles,
} from '@/domains/grid/components/layout-option/layout-option.styles';
import {
  formatLayout,
  type GridLayout,
  gridSizes,
} from '@/domains/grid/utils/grid-layout';
import { brandPoint, type Point } from '@/shared/styles/tokens';

type LayoutOptionProps = {
  layout: GridLayout;
  selected: boolean;
  onPress: () => void;
  point?: Point;
};

export const LayoutOption = ({
  layout,
  selected,
  onPress,
  point = brandPoint,
}: LayoutOptionProps) => {
  const { columns, rows } = gridSizes[layout];
  const preview = getPreviewStyles(selected, point);

  return (
    <Pressable
      style={({ pressed }) => [
        styles.option,
        getOptionStyles(selected, pressed, point),
      ]}
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      accessibilityLabel={`${formatLayout(layout)} 배치`}
    >
      <View style={[styles.canvas, preview.canvas]}>
        {Array.from({ length: rows }, (_, row) => (
          <View key={row} style={styles.row}>
            {Array.from({ length: columns }, (_, column) => (
              <View key={column} style={[styles.cell, preview.cell]} />
            ))}
          </View>
        ))}
      </View>
    </Pressable>
  );
};
