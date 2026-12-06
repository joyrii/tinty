export const contents = {
  share: '공유',
  save: '이미지로 저장',
};

export const saveMessages = {
  saved: { message: '리캡을 사진첩에 저장했어요', type: 'success' },
  denied: { message: '사진첩에 저장하려면 권한이 필요해요', type: 'error' },
  failed: { message: '저장하지 못했어요. 다시 시도해 주세요', type: 'error' },
} as const;
