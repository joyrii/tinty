import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, useWindowDimensions } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  type DayAction,
  DayActions,
} from '@/domains/archive/components/day-actions/day-actions';
import { GridCapture } from '@/domains/grid/components/grid-capture/grid-capture';
import { GridPreview } from '@/domains/grid/components/grid-preview/grid-preview';
import { useGridExport } from '@/domains/grid/hooks/use-grid-export';
import { getGridSettings } from '@/domains/grid/utils/grid-settings';
import { useRecord } from '@/domains/record/hooks/use-record';
import { useTodayColor } from '@/domains/today-color/hooks/use-today-color';
import {
  getActionsPosition,
  getScreenStyles,
  getTopPosition,
  styles,
} from '@/pages/day-detail/day-detail.styles';
import { contents } from '@/pages/day-detail/day-detail-contents';
import { EditIcon, ShareIcon } from '@/shared/assets/icons';
import { TopAppBar } from '@/shared/components/top-app-bar/top-app-bar';
import { motion } from '@/shared/styles/tokens';
import { formatFullDate, fromDateKey } from '@/shared/utils/date';

export const DayDetail = () => {
  const { date } = useLocalSearchParams<{ date: string }>();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { top, bottom } = useSafeAreaInsets();

  const { point } = useTodayColor(date);
  const { photos, grid } = useRecord(date);
  const { captureTarget, share } = useGridExport();

  const [actionsVisible, setActionsVisible] = useState(false);

  const settings = getGridSettings(grid, photos.length);
  const photoUris = photos.map((photo) => photo.uri);

  const actions: DayAction[] = [
    {
      key: 'edit',
      label: contents.edit,
      icon: EditIcon,
      onPress: () => router.push({ pathname: '/grid', params: { date } }),
    },
    { key: 'share', label: contents.share, icon: ShareIcon, onPress: share },
  ];

  return (
    <Pressable
      style={[styles.screen, getScreenStyles(settings.border, point)]}
      onPress={() => setActionsVisible(!actionsVisible)}
    >
      <GridPreview
        photos={photoUris}
        layout={settings.layout}
        border={settings.border}
        point={point}
        width={width}
      />

      {actionsVisible && (
        <>
          <Animated.View
            entering={FadeIn.duration(motion.base)}
            exiting={FadeOut.duration(motion.base)}
            style={styles.dim}
            pointerEvents="none"
          />
          <Animated.View
            entering={FadeIn.duration(motion.base)}
            exiting={FadeOut.duration(motion.base)}
            style={[styles.top, getTopPosition(top)]}
          >
            <TopAppBar title={formatFullDate(fromDateKey(date))} type="back" />
          </Animated.View>
          <DayActions
            actions={actions}
            style={[styles.actions, getActionsPosition(bottom)]}
          />
        </>
      )}

      <GridCapture
        ref={captureTarget}
        photos={photoUris}
        settings={settings}
        point={point}
      />
    </Pressable>
  );
};
