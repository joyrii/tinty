import { Text } from 'react-native';

import { styles } from '@/domains/mock/components/mock-data-section/mock-data-section.styles';
import {
  contents,
  getSeedDone,
} from '@/domains/mock/components/mock-data-section/mock-data-section-contents';
import { seedMockData } from '@/domains/mock/utils/mock-data';
import { ArchiveIcon } from '@/shared/assets/icons';
import { ListItem } from '@/shared/components/list-item/list-item';

type MockDataSectionProps = {
  onMessage: (message: string) => void;
};

export const MockDataSection = ({ onMessage }: MockDataSectionProps) => {
  const handleSeed = async () => {
    onMessage(contents.seeding);
    onMessage(getSeedDone(await seedMockData()));
  };

  return (
    <>
      <Text style={styles.group}>{contents.group}</Text>
      <ListItem title={contents.seed} icon={ArchiveIcon} onPress={handleSeed} />
    </>
  );
};
