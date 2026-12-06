import { Text, View } from 'react-native';
import Graphic, { Path } from 'react-native-svg';

import {
  getMarkStyles,
  type GridMarkTone,
  styles,
} from '@/domains/grid/components/grid-mark/grid-mark.styles';
import { paths } from '@/shared/components/character/character.paths';

const LINE_WIDTH = 6;

type GridMarkProps = {
  height: number;
  tone: GridMarkTone;
};

export const GridMark = ({ height, tone }: GridMarkProps) => {
  const mark = getMarkStyles(height, tone);

  return (
    <View style={[styles.mark, mark.mark]}>
      <Graphic
        width={mark.character.width}
        height={mark.character.height}
        viewBox="0 0 108 120"
        fill="none"
      >
        <Path
          d={paths.outline}
          stroke={mark.color}
          strokeWidth={LINE_WIDTH}
          strokeLinecap="round"
        />
        <Path
          d={paths.sprout}
          stroke={mark.color}
          strokeWidth={LINE_WIDTH}
          strokeLinecap="round"
        />
        <Path d={paths.eyeLeft} fill={mark.color} />
        <Path d={paths.eyeRight} fill={mark.color} />
        <Path
          d={paths.mouth}
          stroke={mark.color}
          strokeWidth={LINE_WIDTH}
          strokeLinecap="round"
        />
      </Graphic>
      <Text style={[styles.word, mark.word]}>tinty</Text>
    </View>
  );
};
