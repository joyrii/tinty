import { type Tone } from '@/domains/archive/utils/recap';

const QUIET_COUNT = 3;
const countWords = ['', '한', '두', '세'];

const toneLines: Record<Tone, string> = {
  red: '붉은빛이 많은 달이었네',
  orange: '주황빛이 많은 달이었네',
  yellow: '노란빛이 많은 달이었네',
  green: '초록빛이 많은 달이었네',
  blue: '푸른빛이 많은 달이었네',
  purple: '보랏빛이 많은 달이었네',
  neutral: '차분한 색이 많은 달이었네',
};

export const getRecapTitle = (month: number, count: number) => {
  if (count <= QUIET_COUNT) {
    return `${month}월엔 ${countWords[count]} 가지 색을 모았어요`;
  }
  return `${month}월엔 이런 색들을 모았어요`;
};

export const getCountLabel = (count: number) => `${count}일의 색`;

export const getHandLine = (count: number, tone: Tone) => {
  if (count <= QUIET_COUNT) return '조용한 달도 좋아';
  return toneLines[tone];
};
