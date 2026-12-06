export const contents = {
  first: {
    eyebrow: (date: string) => `${date}의 색`,
    hand: '오늘은 이 색을 찾아볼까?',
    reroll: '다시 뽑기',
    hint: '다시 뽑기는 하루 한 번만 할 수 있어요',
  },
  rerolled: {
    eyebrow: (date: string) => `${date}의 색 · 다시 뽑은 색`,
    hand: '이번엔 이 색이에요',
    reroll: '다시 뽑기 완료',
    hint: '오늘의 다시 뽑기는 이미 썼어요',
  },
};

export const CONFIRM_LABEL = '이 색으로 할게요';
export const REROLL_CONFIRM_TOAST = '다시 뽑기는 하루 한 번만 할 수 있어요';
