import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import { getPhotoUsage } from '@/domains/record/utils/photo-files';

export const usePhotoUsage = () => {
  const [usage, setUsage] = useState(getPhotoUsage);

  useFocusEffect(
    useCallback(() => {
      setUsage(getPhotoUsage());
    }, []),
  );

  return usage;
};
