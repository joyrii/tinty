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
};

export const getLayoutCaption = (photoCount: number) => {
  const layout = recommendLayout(photoCount);
  const caption = `사진 ${photoCount}장 → ${formatLayout(layout)} 추천`;
  const cellCount = getCellCount(layout);

  if (photoCount <= cellCount) return caption;
  return `${caption} (${cellCount}장 넣기)`;
};
