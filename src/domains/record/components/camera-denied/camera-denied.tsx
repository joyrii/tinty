import { Linking, Text, View } from 'react-native';

import { styles } from '@/domains/record/components/camera-denied/camera-denied.styles';
import { contents } from '@/domains/record/components/camera-denied/camera-denied-contents';
import { ImageIcon } from '@/shared/assets/icons';
import { Button } from '@/shared/components/button/button';
import { Character } from '@/shared/components/character/character';
import { type Point } from '@/shared/styles/tokens';

type CameraDeniedProps = {
  point: Point;
  onLibrary: () => void;
};

export const CameraDenied = ({ point, onLibrary }: CameraDeniedProps) => (
  <View style={styles.body}>
    <View style={styles.character}>
      <Character mood="rest" size="lg" color={point.daily} />
    </View>
    <Text style={styles.title}>{contents.title}</Text>
    <Text style={styles.message}>{contents.body}</Text>
    <View style={styles.actions}>
      <Button
        label={contents.settings}
        size="md"
        point={point}
        onPress={Linking.openSettings}
        style={styles.button}
      />
      <Button
        label={contents.library}
        variant="ghost"
        size="md"
        icon={ImageIcon}
        point={point}
        onPress={onLibrary}
        style={styles.button}
      />
    </View>
  </View>
);
