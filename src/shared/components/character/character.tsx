import Graphic, { Path } from 'react-native-svg';

import { paths } from '@/shared/components/character/character.paths';
import {
  type CharacterMood,
  type CharacterSize,
  DEFAULT_FILL,
  fillOpacity,
  getBodyColor,
  LINE_COLOR,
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
  const bodyColor = getBodyColor(color);

  return (
    <Graphic width={width} height={height} viewBox="0 0 108 120" fill="none">
      <Path d={paths.body} fill={bodyColor} opacity={fillOpacity[mood]} />

      <Path
        d={paths.outline}
        stroke={LINE_COLOR}
        strokeWidth={4.08}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d={paths.sprout}
        stroke={LINE_COLOR}
        strokeWidth={4.08}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {isResting ? (
        <>
          <Path
            d={paths.restEyeLeft}
            stroke={LINE_COLOR}
            strokeWidth={3.12}
            strokeLinecap="round"
          />
          <Path
            d={paths.restEyeRight}
            stroke={LINE_COLOR}
            strokeWidth={3.12}
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          <Path d={paths.eyeLeft} fill={LINE_COLOR} />
          <Path d={paths.eyeRight} fill={LINE_COLOR} />
        </>
      )}

      <Path
        d={paths.mouth}
        stroke={LINE_COLOR}
        strokeWidth={3}
        strokeLinecap="round"
      />
    </Graphic>
  );
};
