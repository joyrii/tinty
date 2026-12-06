import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, useWindowDimensions } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  type DayAction,
  DayActions,
} from '@/domains/archive/components/day-actions/day-actions';
import { DayMemoSheet } from '@/domains/archive/components/day-memo-sheet/day-memo-sheet';
import { EmptyDay } from '@/domains/archive/components/empty-day/empty-day';
import { RemainingPhotosSheet } from '@/domains/archive/components/remaining-photos-sheet/remaining-photos-sheet';
import { GridCapture } from '@/domains/grid/components/grid-capture/grid-capture';
import { GridPreview } from '@/domains/grid/components/grid-preview/grid-preview';
import { useGridExport } from '@/domains/grid/hooks/use-grid-export';
import { getCellCount } from '@/domains/grid/utils/grid-layout';
import { getGridSettings } from '@/domains/grid/utils/grid-settings';
import { useRecord } from '@/domains/record/hooks/use-record';
import { useDayColor } from '@/domains/today-color/hooks/use-day-color';
import {
  getActionsPosition,
  getScreenStyles,
  getTopPosition,
  styles,
} from '@/pages/day-detail/day-detail.styles';
import {
  contents,
  getRemainingLabel,
} from '@/pages/day-detail/day-detail-contents';
import {
  EditIcon,
  ImageIcon,
  MemoIcon,
  MoreIcon,
  ShareIcon,
} from '@/shared/assets/icons';
import { Dialog } from '@/shared/components/dialog/dialog';
import { IconButton } from '@/shared/components/icon-button/icon-button';
import { TopAppBar } from '@/shared/components/top-app-bar/top-app-bar';
import { motion } from '@/shared/styles/tokens';
import { formatFullDate, fromDateKey } from '@/shared/utils/date';

type DaySheet = 'memo' | 'remaining';

export const DayDetail = () => {
  const { date } = useLocalSearchParams<{ date: string }>();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { top, bottom } = useSafeAreaInsets();

  const { hex, point, keep } = useDayColor(date);
  const { photos, grid, clear } = useRecord(date);
  const { captureTarget, share } = useGridExport();

  const [actionsVisible, setActionsVisible] = useState(false);
  const [sheet, setSheet] = useState<DaySheet>();
  const [deleteVisible, setDeleteVisible] = useState(false);

  const settings = getGridSettings(grid, photos.length);
  const photoUris = photos.map((photo) => photo.uri);
  const remaining = photoUris.slice(getCellCount(settings.layout));

  const openRecord = () => {
    setSheet(undefined);
    router.push({ pathname: '/record', params: { date } });
  };

  const openGrid = () => {
    setSheet(undefined);
    router.push({ pathname: '/grid', params: { date } });
  };

  const handleDelete = () => {
    clear();
    setDeleteVisible(false);
    router.back();
  };

  const recordDay = () => {
    keep();
    openRecord();
  };

  const title = formatFullDate(fromDateKey(date));

  if (photos.length === 0) {
    return (
      <EmptyDay title={title} hex={hex} point={point} onRecord={recordDay} />
    );
  }

  const actions: DayAction[] = [
    {
      key: 'memo',
      label: contents.memo,
      icon: MemoIcon,
      onPress: () => setSheet('memo'),
    },
    ...(remaining.length > 0
      ? [
          {
            key: 'remaining',
            label: getRemainingLabel(remaining.length),
            icon: ImageIcon,
            onPress: () => setSheet('remaining'),
          },
        ]
      : []),
    { key: 'edit', label: contents.edit, icon: EditIcon, onPress: openGrid },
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
            <TopAppBar
              title={title}
              type="back"
              action={
                <IconButton
                  icon={MoreIcon}
                  accessibilityLabel={contents.more}
                  onPress={() => setDeleteVisible(true)}
                />
              }
            />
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

      <DayMemoSheet
        visible={sheet === 'memo'}
        dayLine={settings.dayLine}
        photos={photos}
        point={point}
        onEdit={openRecord}
        onClose={() => setSheet(undefined)}
      />

      <RemainingPhotosSheet
        visible={sheet === 'remaining'}
        photos={remaining}
        point={point}
        onRemake={openGrid}
        onClose={() => setSheet(undefined)}
      />

      <Dialog
        visible={deleteVisible}
        type="destructive"
        title={contents.deleteTitle}
        body={contents.deleteBody}
        confirmLabel={contents.deleteConfirm}
        point={point}
        onConfirm={handleDelete}
        onCancel={() => setDeleteVisible(false)}
      />
    </Pressable>
  );
};
