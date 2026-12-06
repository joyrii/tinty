import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { RecapCapture } from '@/domains/archive/components/recap-capture/recap-capture';
import { RecapSummary } from '@/domains/archive/components/recap-summary/recap-summary';
import { getMainHex, loadMonthColors } from '@/domains/archive/utils/recap';
import {
  type SaveResult,
  useGridExport,
} from '@/domains/grid/hooks/use-grid-export';
import { getRecapPoint, styles } from '@/pages/recap/recap.styles';
import { contents, saveMessages } from '@/pages/recap/recap-contents';
import { DownloadIcon, ShareIcon } from '@/shared/assets/icons';
import { Button } from '@/shared/components/button/button';
import { IconButton } from '@/shared/components/icon-button/icon-button';
import { Toast } from '@/shared/components/toast/toast';
import { useToast } from '@/shared/components/toast/use-toast';
import { TopAppBar } from '@/shared/components/top-app-bar/top-app-bar';

export const Recap = () => {
  const { month: monthKey } = useLocalSearchParams<{ month: string }>();
  const router = useRouter();

  const [colors] = useState(() => loadMonthColors(monthKey));
  const month = Number(monthKey.slice(5, 7));
  const point = getRecapPoint(getMainHex(colors));

  const { captureTarget, save, share } = useGridExport();
  const toast = useToast();
  const [saveType, setSaveType] = useState<SaveResult>('saved');

  const handleSave = async () => {
    const result = await save();
    setSaveType(result);
    toast.show(saveMessages[result].message);
  };

  const openDay = (dateKey: string) =>
    router.push({ pathname: '/day/[date]', params: { date: dateKey } });

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <TopAppBar title="" type="close" />

      <ScrollView contentContainerStyle={styles.content}>
        <RecapSummary
          month={month}
          colors={colors}
          motion="idle"
          onDayPress={openDay}
        />
      </ScrollView>

      <View style={styles.bottomBar}>
        <IconButton
          icon={ShareIcon}
          accessibilityLabel={contents.share}
          variant="tonal"
          size="lg"
          point={point}
          onPress={share}
        />
        <Button
          label={contents.save}
          size="lg"
          icon={DownloadIcon}
          point={point}
          onPress={handleSave}
          style={styles.save}
        />
      </View>

      <RecapCapture ref={captureTarget} month={month} colors={colors} />

      {toast.message && (
        <Toast
          message={toast.message}
          type={saveMessages[saveType].type}
          style={styles.toast}
        />
      )}
    </SafeAreaView>
  );
};
