export const slides = [
  {
    title: '매일 하나, 오늘의 색',
    body: '틴티가 매일 색 하나를 건네요.\n하루 동안 그 색을 찾아보세요.',
  },
  {
    title: '찾은 순간을 찍어 두기',
    body: '장수 제한 없이, 잘 찍지 않아도 괜찮아요.\n색이 꼭 맞지 않아도 돼요.',
  },
  {
    title: '한 달이 팔레트가 돼요',
    body: '모인 색과 사진을 달력에서\n다시 꺼내 볼 수 있어요.',
  },
];

export const contents = {
  skip: '건너뛰기',
};

export const getNextLabel = (isLast: boolean) => {
  if (isLast) return '시작하기';
  return '다음';
};
