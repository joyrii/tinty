import Graphic, { Path } from 'react-native-svg';

import { path, VIEW_BOX } from '@/shared/components/wordmark/wordmark.paths';
import { color as colors } from '@/shared/styles/tokens';

const RATIO = 95 / 216;

type WordmarkProps = {
  width?: number;
  color?: string;
};

export const Wordmark = ({
  width = 132,
  color = colors.brand.onNavy,
}: WordmarkProps) => (
  <Graphic width={width} height={width * RATIO} viewBox={VIEW_BOX} fill="none">
    <Path d={path} fill={color} />
  </Graphic>
);
