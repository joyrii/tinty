import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

import { checkCamera } from '@/domains/record/utils/photo-files';

export const useCameraDenied = () => {
  const [denied, setDenied] = useState(false);

  useEffect(() => {
    if (!denied) return;

    const subscription = AppState.addEventListener('change', async (state) => {
      if (state !== 'active') return;
      if (await checkCamera()) setDenied(false);
    });
    return () => subscription.remove();
  }, [denied]);

  return { denied, setDenied };
};
