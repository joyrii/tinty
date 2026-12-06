import Animated from 'react-native-reanimated';
import Graphic, { Path } from 'react-native-svg';

import { type CharacterMotion } from '@/shared/components/character/character.motion';
import { paths } from '@/shared/components/character/character.paths';
import {
  type CharacterMood,
  type CharacterSize,
  DEFAULT_FILL,
  fillOpacity,
  getBodyColor,
  LINE_COLOR,
  sizes,
  styles,
} from '@/shared/components/character/character.styles';
import { useCharacterMotion } from '@/shared/components/character/use-character-motion';

type CharacterProps = {
  mood?: CharacterMood;
  size?: CharacterSize;
  color?: string;
  motion?: CharacterMotion;
  onMotionEnd?: () => void;
};

export const Character = ({
  mood = 'basic',
  size = 'md',
  color = DEFAULT_FILL,
  motion,
  onMotionEnd,
}: CharacterProps) => {
  const { width, height } = sizes[size];
  const isResting = mood === 'rest';
  const bodyColor = getBodyColor(color);
  const motionStyle = useCharacterMotion(motion, onMotionEnd);

  return (
    <Animated.View style={[styles.wrapper, motionStyle]}>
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
    </Animated.View>
  );
};
