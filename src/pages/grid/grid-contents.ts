import {
  formatLayout,
  getCellCount,
  recommendLayout,
} from '@/domains/grid/utils/grid-layout';

export const contents = {
  title: '그리드 만들기',
  layout: '배치',
  border: '테두리',
  dayLinePlaceholder: '하루 한 줄 남기기 (안 써도 돼요)',
  share: '공유',
  save: '사진첩에 저장',
  done: '완료',
};

export const saveMessages = {
  saved: { message: '그리드를 사진첩에 저장했어요', type: 'success' },
  denied: { message: '사진첩에 저장하려면 권한이 필요해요', type: 'error' },
  failed: { message: '저장하지 못했어요. 다시 시도해 주세요', type: 'error' },
} as const;

export const getLayoutCaption = (photoCount: number) => {
  const layout = recommendLayout(photoCount);
  const caption = `사진 ${photoCount}장 → ${formatLayout(layout)} 추천`;
  const cellCount = getCellCount(layout);

  if (photoCount <= cellCount) return caption;
  return `${caption} (${cellCount}장 넣기)`;
};
