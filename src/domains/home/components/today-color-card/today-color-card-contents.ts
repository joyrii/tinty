import { CameraIcon } from '@/shared/assets/icons';

export const contents = {
  closed: {
    hand: '오늘의 색이 기다리고 있어요',
    button: {
      label: '오늘의 색 열어보기',
      variant: 'primary',
      size: 'lg',
    },
  },
  unrecorded: {
    hand: '오늘은 이 색을 찾아볼까?',
    button: {
      label: '기록하기',
      variant: 'primary',
      size: 'lg',
      icon: CameraIcon,
    },
  },
  recorded: {
    hand: '오늘도 한 조각 모았네!',
    button: {
      label: '이어서 기록하기',
      variant: 'secondary',
      size: 'lg',
    },
  },
} as const;
