export type PhotoTone = 'sunset' | 'sea' | 'leaf';

export const tones: Record<
  PhotoTone,
  { light: string; mid: string; deep: string }
> = {
  sunset: { light: '#FBE3C4', mid: '#F4B183', deep: '#E7735A' },
  sea: { light: '#E3F0F6', mid: '#9CC7E0', deep: '#4F86AE' },
  leaf: { light: '#EEF3E2', mid: '#B9D3A0', deep: '#6E9A5C' },
};
