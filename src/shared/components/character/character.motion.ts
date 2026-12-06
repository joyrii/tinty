export type CharacterMotion = 'idle' | 'bounce';

export const idle = {
  duration: 2400,
  stretch: 0.02,
  tilt: 2,
};

export const bounce = {
  duration: 1200,
  hops: [
    { height: 56, rise: 220, fall: 200, squashX: 1.14, squashY: 0.84 },
    { height: 20, rise: 160, fall: 140, squashX: 1.08, squashY: 0.92 },
  ],
  squash: 80,
};
