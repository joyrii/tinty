import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { styles } from '@/domains/archive/components/empty-day/empty-day.styles';
import { contents } from '@/domains/archive/components/empty-day/empty-day-contents';
import { CameraIcon } from '@/shared/assets/icons';
import { Button } from '@/shared/components/button/button';
import { Character } from '@/shared/components/character/character';
import { TopAppBar } from '@/shared/components/top-app-bar/top-app-bar';
import { type Point } from '@/shared/styles/tokens';

type EmptyDayProps = {
  title: string;
  hex: string;
  point: Point;
  onRecord: () => void;
};

export const EmptyDay = ({ title, hex, point, onRecord }: EmptyDayProps) => (
  <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
    <TopAppBar title={title} type="back" />

    <View style={styles.body}>
      <View style={styles.character}>
        <Character mood="rest" size="lg" color={hex} />
      </View>
      <Text style={styles.title}>{contents.title}</Text>
      <Text style={styles.message}>{contents.body}</Text>
      <Button
        label={contents.record}
        icon={CameraIcon}
        size="md"
        point={point}
        onPress={onRecord}
        style={styles.button}
      />
    </View>
  </SafeAreaView>
);
