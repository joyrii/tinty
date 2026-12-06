import { useState } from 'react';
import { Image, Text, View } from 'react-native';

import { styles } from '@/domains/record/components/photo-memo-sheet/photo-memo-sheet.styles';
import { contents } from '@/domains/record/components/photo-memo-sheet/photo-memo-sheet-contents';
import { BottomSheet } from '@/shared/components/bottom-sheet/bottom-sheet';
import { Button } from '@/shared/components/button/button';
import { TextField } from '@/shared/components/text-field/text-field';
import { limits, type Point } from '@/shared/styles/tokens';

type PhotoMemoSheetProps = {
  visible: boolean;
  uri: string;
  memo: string;
  order: number;
  total: number;
  point: Point;
  onSave: (memo: string) => void;
  onClose: () => void;
};

export const PhotoMemoSheet = ({
  visible,
  uri,
  memo,
  order,
  total,
  point,
  onSave,
  onClose,
}: PhotoMemoSheetProps) => {
  const [draft, setDraft] = useState(memo);

  const over = draft.length > limits.photoMemo;

  return (
    <BottomSheet visible={visible} onClose={onClose}>
      <View style={styles.content}>
        <View style={styles.head}>
          <Text style={styles.title} accessibilityRole="header">
            {contents.title}
          </Text>
          <Text style={styles.count}>
            {order} / {total}
          </Text>
        </View>

        <Image source={{ uri }} style={styles.photo} resizeMode="cover" />

        <TextField
          label={contents.label}
          value={draft}
          onChangeText={setDraft}
          limit={limits.photoMemo}
          placeholder={contents.placeholder}
          point={point}
        />

        <Button
          label={contents.save}
          size="lg"
          point={point}
          disabled={over}
          onPress={() => onSave(draft.trim())}
          style={styles.button}
        />
      </View>
    </BottomSheet>
  );
};
