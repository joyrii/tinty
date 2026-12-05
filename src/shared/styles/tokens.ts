const atomic = {
  ivory: {
    50: '#FFFFFD',
    100: '#FAFAF7',
    200: '#F2F2EE',
    300: '#E7E7E2',
    400: '#D6D6D0',
  },
  sunny: { 400: '#F6C445' },
  grey: {
    50: '#F5F5F5',
    100: '#EBEBEB',
    200: '#DCDCDC',
    300: '#C7C7C7',
    400: '#A8A8A8',
    500: '#878787',
    600: '#696969',
    700: '#4D4D4D',
    800: '#333333',
    900: '#1E1E1E',
  },
  ink: { 300: '#A9B0BF', 500: '#6B7489', 700: '#3E4A63', 900: '#262D3D' },
  red: { 100: '#FBE5DF', 500: '#D65A4A' },
  green: { 100: '#E2EFE3', 500: '#4F8F63' },
  white: '#FFFFFF',
} as const;

export const color = {
  brand: {
    navy: atomic.ink[700],
    onNavy: atomic.ivory[50],
    dot: atomic.sunny[400],
  },
  bg: {
    canvas: atomic.ivory[100],
    surface: atomic.ivory[50],
    sunken: atomic.ivory[200],
    muted: atomic.grey[100],
    inverse: atomic.grey[900],
  },
  text: {
    primary: atomic.grey[900],
    secondary: atomic.grey[700],
    tertiary: atomic.grey[600],
    disabled: atomic.grey[400],
    inverse: atomic.ivory[50],
  },
  border: {
    subtle: atomic.ivory[300],
    default: atomic.grey[200],
    strong: atomic.grey[400],
  },
  icon: {
    primary: atomic.grey[900],
    secondary: atomic.grey[600],
    disabled: atomic.grey[400],
  },
  nav: {
    active: atomic.grey[900],
    inactive: atomic.grey[600],
  },
  status: {
    danger: atomic.red[500],
    dangerSoft: atomic.red[100],
    success: atomic.green[500],
    successSoft: atomic.green[100],
  },
  overlay: {
    scrim: 'rgba(38, 45, 61, 0.4)',
    pressed: 'rgba(30, 30, 30, 0.14)',
    pressedSoft: 'rgba(30, 30, 30, 0.08)',
    detailDim: 'rgba(38, 45, 61, 0.28)',
  },
} as const;

export type Point = {
  daily: string;
  main: string;
  strong: string;
  soft: string;
  subtle: string;
  line: string;
  onPoint: string;
  nearInk: boolean;
};

type RGB = [number, number, number];
const hexToRgb = (h: string): RGB => {
  const s = h.replace('#', '');
  const f =
    s.length === 3
      ? s
          .split('')
          .map((c) => c + c)
          .join('')
      : s;
  return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)) as RGB;
};
const rgbToHex = (a: number[]) =>
  '#' +
  a
    .map((v) =>
      Math.round(Math.max(0, Math.min(255, v)))
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')
    .toUpperCase();
const channel = (c: number) => {
  c /= 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const gamma = (c: number) =>
  255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
const luminance = (h: string) => {
  const [r, g, b] = hexToRgb(h);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
};
export const contrast = (a: string, b: string) => {
  const x = luminance(a),
    y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};

const toOklch = (hex: string) => {
  const [r, g, b] = hexToRgb(hex).map(channel);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  return { L, C: Math.hypot(A, B), H: (Math.atan2(B, A) * 180) / Math.PI };
};
const fromOklch = (L: number, C: number, H: number) => {
  const h = (H * Math.PI) / 180;
  for (let c = C; ; c = Math.max(0, c - 0.005)) {
    const A = c * Math.cos(h),
      B = c * Math.sin(h);
    const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
    const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
    const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
    const rgb = [
      4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
      -0.0041960771 * l - 0.7034186147 * m + 1.707692694 * s,
    ];
    if (c === 0 || rgb.every((v) => v >= 0 && v <= 1))
      return rgbToHex(rgb.map(gamma));
  }
};

const normalizeHex = (h: string) => rgbToHex(hexToRgb(h));

const pointTone = {
  strong: [0.49, 0.13],
  line: [0.81, 0.09],
  soft: [0.92, 0.05],
  subtle: [0.96, 0.025],
} as const;

export function makePoint(hex: string): Point {
  const daily = normalizeHex(hex);
  const { L, C, H } = toOklch(daily);
  const hue = H > 70 && H < 110 ? 70 + (H - 70) * 0.4 : H;
  const tone = ([L, c]: readonly [number, number]) =>
    fromOklch(L, C < 0.03 ? 0 : c, hue);

  const ink = atomic.grey[900],
    light = atomic.ivory[50];

  let main = daily;
  if (Math.max(contrast(main, ink), contrast(main, light)) < 4.5) {
    for (let l = L; contrast(main, light) < 4.5; l -= 0.01)
      main = fromOklch(l, C, H);
  }
  return {
    daily,
    main,
    strong: tone(pointTone.strong),
    soft: tone(pointTone.soft),
    subtle: tone(pointTone.subtle),
    line: tone(pointTone.line),
    onPoint: contrast(main, ink) >= contrast(main, light) ? ink : light,
    nearInk: contrast(daily, ink) < 1.6,
  };
}

export const brandPoint: Point = {
  ...makePoint(color.brand.navy),
  daily: color.brand.dot,
  strong: color.brand.navy,
};

export function randomDailyHex(seed?: string): string {
  let n: number;
  if (seed) {
    let h = 2166136261;
    for (let i = 0; i < seed.length; i++) {
      h ^= seed.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    n = (h >>> 0) & 0xffffff;
  } else {
    n = Math.floor(Math.random() * 0x1000000);
  }
  return '#' + n.toString(16).padStart(6, '0').toUpperCase();
}

export const font = {
  regular: 'pretendard-regular',
  medium: 'pretendard-medium',
  semibold: 'pretendard-semibold',
  numMedium: 'fredoka-medium',
  numSemiBold: 'fredoka-semibold',
  hand: 'gamja-flower',
} as const;

const t = (
  fontFamily: string,
  fontSize: number,
  lineHeight: number,
  letterSpacingPct = 0,
) => ({
  fontFamily,
  fontSize,
  lineHeight,
  letterSpacing: +((fontSize * letterSpacingPct) / 100).toFixed(2),
  includeFontPadding: false,
});

export const text = {
  displayDate: t(font.numSemiBold, 36, 44),
  titleLg: t(font.semibold, 22, 30, -2),
  titleMd: t(font.semibold, 18, 26, -2),
  titleSm: t(font.semibold, 16, 24, -1),
  bodyLg: t(font.regular, 15, 22, -1),
  bodyLgStrong: t(font.medium, 15, 22, -1),
  bodyMd: t(font.regular, 14, 20, -1),
  bodyMdStrong: t(font.medium, 14, 20, -1),
  buttonLg: t(font.semibold, 15, 22, -1),
  buttonMd: t(font.semibold, 14, 20, -1),
  buttonSm: t(font.semibold, 12, 16),
  labelMd: t(font.medium, 12, 16),
  labelSm: t(font.medium, 11, 15),
  caption: t(font.regular, 11, 15),
  numberSm: t(font.numMedium, 14, 18),
  handMd: t(font.hand, 16, 22),
} as const;

export const space = {
  0: 0,
  '2xs': 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
  '6xl': 64,
} as const;

export const layout = { screenX: 20, sectionGap: 32 } as const;

export const radius = {
  none: 0,
  xs: 4,
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 20,
  full: 999,
} as const;

const shadowColor = atomic.ink[900];
export const shadow = {
  sm: {
    shadowColor,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 3,
  },
  lg: {
    shadowColor,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.14,
    shadowRadius: 28,
    elevation: 8,
  },
} as const;

export const iconSize = { '2xs': 14, xs: 16, sm: 18, md: 20, lg: 24 } as const;
export const borderWidth = { hairline: 1, focus: 1.5 } as const;
export const motion = { fast: 150, base: 220, slow: 320 } as const;

export const gridImage = {
  width: 1080,
  height: 1920,
  borderRatio: 0.016,
  gapRatio: 0.011,
  layouts: ['2x2', '2x3', '3x3'] as const,
  borderColors: { ivory: atomic.ivory[50], black: atomic.grey[900] },
  mark: {
    heightRatio: 0.042,
    toneThreshold: 0.5,
    colors: { dark: atomic.grey[900], light: atomic.ivory[50] },
  },
} as const;

export const limits = {
  photoMemo: 50,
  dayLine: 50,
  photoLongEdge: 2048,
} as const;

export const pressedColor = (hex: string, amount = 0.14) => {
  const [r, g, b] = hexToRgb(hex);
  const [ir, ig, ib] = hexToRgb(atomic.grey[900]);
  const mix = (c: number, ink: number) => c + (ink - c) * amount;
  return rgbToHex([mix(r, ir), mix(g, ig), mix(b, ib)]);
};
