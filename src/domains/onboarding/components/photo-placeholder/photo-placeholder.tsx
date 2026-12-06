import Graphic, {
  ClipPath,
  Defs,
  Ellipse,
  LinearGradient,
  Rect,
  Stop,
} from 'react-native-svg';

import {
  type PhotoTone,
  tones,
} from '@/domains/onboarding/components/photo-placeholder/photo-placeholder.tones';
import { radius } from '@/shared/styles/tokens';

const VIEW_SIZE = 130;

type PhotoPlaceholderProps = {
  tone: PhotoTone;
  size: number;
};

export const PhotoPlaceholder = ({ tone, size }: PhotoPlaceholderProps) => {
  const { light, mid, deep } = tones[tone];

  return (
    <Graphic
      width={size}
      height={size}
      viewBox={`0 0 ${VIEW_SIZE} ${VIEW_SIZE}`}
    >
      <Defs>
        <LinearGradient id={`sky-${tone}`} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={light} />
          <Stop offset="1" stopColor={mid} />
        </LinearGradient>
        <ClipPath id={`frame-${tone}`}>
          <Rect
            width={VIEW_SIZE}
            height={VIEW_SIZE}
            rx={radius.md}
            ry={radius.md}
          />
        </ClipPath>
      </Defs>
      <Rect
        width={VIEW_SIZE}
        height={VIEW_SIZE}
        fill={`url(#sky-${tone})`}
        clipPath={`url(#frame-${tone})`}
      />
      <Ellipse cx={87} cy={44} rx={24} ry={24} fill={light} />
      <Ellipse
        cx={54.5}
        cy={144.5}
        rx={97.5}
        ry={59.5}
        fill={deep}
        clipPath={`url(#frame-${tone})`}
      />
      <Ellipse
        cx={135.5}
        cy={149}
        rx={81.5}
        ry={49}
        fill={mid}
        clipPath={`url(#frame-${tone})`}
      />
    </Graphic>
  );
};
