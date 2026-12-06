export const contents = {
  title: '기록하기',
  band: '오늘의 색',
  emptyTitle: '사진',
  emptyCaption: '몇 장이든 괜찮아요',
  emptyHint: '오늘 본 그 색, 한 장이면 충분해요',
  memoHint: '사진을 누르면 사진마다 한 줄 메모를 남길 수 있어요',
  gridButton: '그리드 만들기',
  orderCaption: '길게 눌러 순서 바꾸기',
};

export const getHeadCaption = (count: number) => {
  if (count === 0) return contents.emptyCaption;
  if (count === 1) return null;
  return contents.orderCaption;
};

export const getPhotosTitle = (count: number) => {
  if (count === 0) return contents.emptyTitle;
  return `사진 ${count}장`;
};
