import { type FC } from 'react';
import { Pressable, Text, View } from 'react-native';
import { type SvgProps } from 'react-native-svg';

import {
  getIconWrapStyles,
  getPressedStyles,
  ICON_SIZE,
  styles,
} from '@/domains/record/components/photo-source-sheet/photo-source-sheet.styles';
import { contents } from '@/domains/record/components/photo-source-sheet/photo-source-sheet-contents';
import { CameraIcon, ImageIcon } from '@/shared/assets/icons';
import { BottomSheet } from '@/shared/components/bottom-sheet/bottom-sheet';
import { type Point } from '@/shared/styles/tokens';

type PhotoSourceSheetProps = {
  visible: boolean;
  point: Point;
  onCamera: () => void;
  onLibrary: () => void;
  onClose: () => void;
};

type SourceOptionProps = {
  icon: FC<SvgProps>;
  label: string;
  caption: string;
  point: Point;
  onPress: () => void;
};

const SourceOption = ({
  icon: Icon,
  label,
  caption,
  point,
  onPress,
}: SourceOptionProps) => (
  <Pressable
    onPress={onPress}
    accessibilityRole="button"
    style={({ pressed }) => [styles.option, getPressedStyles(pressed)]}
  >
    <View style={[styles.iconWrap, getIconWrapStyles(point)]}>
      <Icon width={ICON_SIZE} height={ICON_SIZE} color={point.strong} />
    </View>
    <View style={styles.text}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.caption}>{caption}</Text>
    </View>
  </Pressable>
);

export const PhotoSourceSheet = ({
  visible,
  point,
  onCamera,
  onLibrary,
  onClose,
}: PhotoSourceSheetProps) => (
  <BottomSheet visible={visible} onClose={onClose}>
    <View style={styles.content}>
      <Text style={styles.title} accessibilityRole="header">
        {contents.title}
      </Text>
      <SourceOption
        icon={CameraIcon}
        label={contents.camera}
        caption={contents.cameraCaption}
        point={point}
        onPress={onCamera}
      />
      <SourceOption
        icon={ImageIcon}
        label={contents.library}
        caption={contents.libraryCaption}
        point={point}
        onPress={onLibrary}
      />
    </View>
  </BottomSheet>
);
