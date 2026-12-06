import Graphic, { Path } from 'react-native-svg';

import { paths } from '@/shared/components/character/character.paths';
import {
  type CharacterMood,
  type CharacterSize,
  DEFAULT_FILL,
  fillOpacity,
  getLineColor,
  sizes,
} from '@/shared/components/character/character.styles';

type CharacterProps = {
  mood?: CharacterMood;
  size?: CharacterSize;
  color?: string;
};

export const Character = ({
  mood = 'basic',
  size = 'md',
  color = DEFAULT_FILL,
}: CharacterProps) => {
  const { width, height } = sizes[size];
  const isResting = mood === 'rest';
  const lineColor = getLineColor(color);

  return (
    <Graphic width={width} height={height} viewBox="0 0 108 120" fill="none">
      <Path d={paths.body} fill={color} opacity={fillOpacity[mood]} />

      <Path
        d={paths.outline}
        stroke={lineColor}
        strokeWidth={4.08}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d={paths.sprout}
        stroke={lineColor}
        strokeWidth={4.08}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {isResting ? (
        <>
          <Path
            d={paths.restEyeLeft}
            stroke={lineColor}
            strokeWidth={3.12}
            strokeLinecap="round"
          />
          <Path
            d={paths.restEyeRight}
            stroke={lineColor}
            strokeWidth={3.12}
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          <Path d={paths.eyeLeft} fill={lineColor} />
          <Path d={paths.eyeRight} fill={lineColor} />
        </>
      )}

      <Path
        d={paths.mouth}
        stroke={lineColor}
        strokeWidth={3}
        strokeLinecap="round"
      />
    </Graphic>
  );
};
