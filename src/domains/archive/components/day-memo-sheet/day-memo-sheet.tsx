import { Image as Thumbnail, Text, View } from 'react-native';

import {
  getDayLineLabelStyles,
  getDayLineStyles,
  styles,
} from '@/domains/archive/components/day-memo-sheet/day-memo-sheet.styles';
import {
  contents,
  getHiddenCaption,
} from '@/domains/archive/components/day-memo-sheet/day-memo-sheet-contents';
import { type RecordPhoto } from '@/domains/record/utils/record-storage';
import { BottomSheet } from '@/shared/components/bottom-sheet/bottom-sheet';
import { Button } from '@/shared/components/button/button';
import { type Point } from '@/shared/styles/tokens';

type DayMemoSheetProps = {
  visible: boolean;
  dayLine: string;
  photos: RecordPhoto[];
  point: Point;
  onEdit: () => void;
  onClose: () => void;
};

export const DayMemoSheet = ({
  visible,
  dayLine,
  photos,
  point,
  onEdit,
  onClose,
}: DayMemoSheetProps) => {
  const memos = photos.filter((photo) => photo.memo);
  const hiddenCount = photos.length - memos.length;
  const empty = !dayLine && memos.length === 0;

  return (
    <BottomSheet visible={visible} onClose={onClose}>
      <View style={styles.content}>
        <Text style={styles.title} accessibilityRole="header">
          {contents.title}
        </Text>

        {dayLine ? (
          <View style={[styles.dayLine, getDayLineStyles(point)]}>
            <Text style={[styles.dayLineLabel, getDayLineLabelStyles(point)]}>
              {contents.dayLine}
            </Text>
            <Text style={styles.dayLineText}>{dayLine}</Text>
          </View>
        ) : null}

        {memos.length > 0 && (
          <View style={styles.memos}>
            {memos.map(({ uri, memo }) => (
              <View key={uri} style={styles.row}>
                <Thumbnail source={{ uri }} style={styles.thumbnail} />
                <Text style={styles.memo} numberOfLines={2}>
                  {memo}
                </Text>
              </View>
            ))}
          </View>
        )}

        {empty && <Text style={styles.caption}>{contents.empty}</Text>}
        {!empty && hiddenCount > 0 && (
          <Text style={styles.caption}>{getHiddenCaption(hiddenCount)}</Text>
        )}

        <Button
          label={contents.edit}
          variant="secondary"
          size="lg"
          point={point}
          onPress={onEdit}
          style={styles.button}
        />
      </View>
    </BottomSheet>
  );
};
