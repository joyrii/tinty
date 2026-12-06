export const contents = {
  title: '설정',
  notificationGroup: '알림',
  notification: '하루 한 번 알림',
  notificationTime: '알림 시간',
  notificationDenied: '알림 권한이 꺼져 있어요. 폰 설정에서 켜 주세요.',
  recordGroup: '기록',
  export: '기록 내보내기 (zip)',
  exportEmpty: '아직 내보낼 기록이 없어요.',
  exportFailed: '내보내지 못했어요. 다시 시도해 주세요.',
  storage: '사진 저장 공간',
  storageNote:
    "기록은 이 폰에만 저장돼요. 앱을 지우면 기록도 사라지니, 폰을 바꾸기 전에 '기록 내보내기'로 백업해 주세요.",
  infoGroup: '정보',
  privacy: '개인정보처리방침',
  contact: '문의하기',
  version: '버전 정보',
  logo: 'tinty',
  tagline: 'COLOR YOUR ORDINARY.',
  comingSoon: '준비 중인 기능입니다.',
};

const BYTES_PER_MB = 1024 * 1024;

export const formatPhotoUsage = (count: number, bytes: number) => {
  const mb = (bytes / BYTES_PER_MB).toFixed(1);
  return `${count}장 · ${mb}MB`;
};
