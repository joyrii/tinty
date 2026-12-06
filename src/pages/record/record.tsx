import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CameraDenied } from '@/domains/record/components/camera-denied/camera-denied';
import { PhotoMemoSheet } from '@/domains/record/components/photo-memo-sheet/photo-memo-sheet';
import { PhotoSourceSheet } from '@/domains/record/components/photo-source-sheet/photo-source-sheet';
import { useCameraDenied } from '@/domains/record/hooks/use-camera-denied';
import { useRecord } from '@/domains/record/hooks/use-record';
import { useTodayColor } from '@/domains/today-color/hooks/use-today-color';
import {
  getBandStyles,
  getTileSize,
  MEMO_ICON_SIZE,
  styles,
} from '@/pages/record/record.styles';
import { contents, getPhotosTitle } from '@/pages/record/record-contents';
import { MemoIcon } from '@/shared/assets/icons';
import { AddPhotoTile } from '@/shared/components/add-photo-tile/add-photo-tile';
import { Button } from '@/shared/components/button/button';
import { Character } from '@/shared/components/character/character';
import { PhotoTile } from '@/shared/components/photo-tile/photo-tile';
import { TopAppBar } from '@/shared/components/top-app-bar/top-app-bar';
import { color } from '@/shared/styles/tokens';
import { formatFullDate, fromDateKey, toDateKey } from '@/shared/utils/date';

export const Record = () => {
  const router = useRouter();

  const { date } = useLocalSearchParams<{ date?: string }>();
  const day = date ? fromDateKey(date) : new Date();
  const dateKey = toDateKey(day);

  const { point } = useTodayColor(dateKey);
  const { photos, addFromLibrary, addFromCamera, removePhoto, updateMemo } =
    useRecord(dateKey);
  const { denied, setDenied } = useCameraDenied();

  const [memoUri, setMemoUri] = useState<string>();
  const [sourceVisible, setSourceVisible] = useState(false);

  const { width } = useWindowDimensions();
  const tileSize = getTileSize(width);
  const band = getBandStyles(point);
  const hasPhotos = photos.length > 0;
  const memoIndex = photos.findIndex((photo) => photo.uri === memoUri);
  const memoPhoto = photos[memoIndex];

  const handleSaveMemo = (memo: string) => {
    if (memoUri) updateMemo(memoUri, memo);
    setMemoUri(undefined);
  };

  const chooseCamera = async () => {
    setSourceVisible(false);
    if ((await addFromCamera()) === 'denied') setDenied(true);
  };

  const chooseLibrary = () => {
    setSourceVisible(false);
    setDenied(false);
    addFromLibrary();
  };

  if (denied) {
    return (
      <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
        <TopAppBar
          title={contents.title}
          type="back"
          onBack={() => setDenied(false)}
        />
        <CameraDenied point={point} onLibrary={chooseLibrary} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <TopAppBar title={contents.title} type="back" />

      <View style={[styles.band, band.band]}>
        <Text style={[styles.bandLabel, band.text]}>{contents.band}</Text>
        <Text style={[styles.bandDate, band.text]}>{formatFullDate(day)}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.head}>
          <Text style={styles.title}>{getPhotosTitle(photos.length)}</Text>
          {!hasPhotos && (
            <Text style={styles.caption}>{contents.emptyCaption}</Text>
          )}
        </View>

        <View style={styles.grid}>
          {photos.map((photo, index) => (
            <PhotoTile
              key={photo.uri}
              uri={photo.uri}
              order={index + 1}
              hasMemo={photo.memo.length > 0}
              size={tileSize}
              onPress={() => setMemoUri(photo.uri)}
              onRemove={() => removePhoto(photo.uri)}
            />
          ))}
          <AddPhotoTile
            size={tileSize}
            onPress={() => setSourceVisible(true)}
          />
        </View>

        {hasPhotos && (
          <View style={styles.memoHint}>
            <MemoIcon
              width={MEMO_ICON_SIZE}
              height={MEMO_ICON_SIZE}
              color={color.icon.secondary}
            />
            <Text style={styles.memoHintText}>{contents.memoHint}</Text>
          </View>
        )}

        {!hasPhotos && (
          <View style={styles.emptyHint}>
            <Character size="sm" color={point.daily} />
            <Text style={styles.emptyHintText}>{contents.emptyHint}</Text>
          </View>
        )}
      </ScrollView>

      <View style={styles.bottomBar}>
        <Button
          label={contents.gridButton}
          size="lg"
          point={point}
          disabled={!hasPhotos}
          onPress={() =>
            router.push({ pathname: '/grid', params: { date: dateKey } })
          }
          style={styles.button}
        />
      </View>

      <PhotoSourceSheet
        visible={sourceVisible}
        point={point}
        onCamera={chooseCamera}
        onLibrary={chooseLibrary}
        onClose={() => setSourceVisible(false)}
      />

      {memoPhoto && (
        <PhotoMemoSheet
          key={memoPhoto.uri}
          visible
          uri={memoPhoto.uri}
          memo={memoPhoto.memo}
          order={memoIndex + 1}
          total={photos.length}
          point={point}
          onSave={handleSaveMemo}
          onClose={() => setMemoUri(undefined)}
        />
      )}
    </SafeAreaView>
  );
};
