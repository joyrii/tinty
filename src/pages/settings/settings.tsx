import Constants from 'expo-constants';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MockDataSection } from '@/domains/mock/components/mock-data-section/mock-data-section';
import { usePhotoUsage } from '@/domains/settings/hooks/use-photo-usage';
import { useSettings } from '@/domains/settings/hooks/use-settings';
import { shareBackup } from '@/domains/settings/utils/record-backup';
import { formatTime } from '@/domains/settings/utils/settings-storage';
import { openTimePicker } from '@/domains/settings/utils/time-picker';
import { useTodayPoint } from '@/domains/today-color/hooks/use-today-point';
import { styles } from '@/pages/settings/settings.styles';
import { contents, formatPhotoUsage } from '@/pages/settings/settings-contents';
import {
  ArchiveIcon,
  BellIcon,
  DownloadIcon,
  InfoIcon,
  LockIcon,
  MemoIcon,
} from '@/shared/assets/icons';
import { ListItem } from '@/shared/components/list-item/list-item';
import { Toast } from '@/shared/components/toast/toast';
import { useToast } from '@/shared/components/toast/use-toast';
import { TopAppBar } from '@/shared/components/top-app-bar/top-app-bar';

const APP_VERSION = Constants.expoConfig?.version ?? '';

export const Settings = () => {
  const { settings, notificationOn, toggleNotification, changeTime } =
    useSettings();
  const toast = useToast();
  const point = useTodayPoint();
  const usage = usePhotoUsage();

  const showComingSoon = () => toast.show(contents.comingSoon);

  const handleNotification = async () => {
    if (!(await toggleNotification())) toast.show(contents.notificationDenied);
  };

  const handleExport = async () => {
    try {
      if ((await shareBackup()) === 'empty') toast.show(contents.exportEmpty);
    } catch {
      toast.show(contents.exportFailed);
    }
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <TopAppBar title={contents.title} />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.group}>{contents.notificationGroup}</Text>
        <ListItem
          title={contents.notification}
          icon={BellIcon}
          trailing="switch"
          checked={notificationOn}
          point={point}
          onPress={() => handleNotification()}
        />
        <ListItem
          title={contents.notificationTime}
          icon={BellIcon}
          trailing="value"
          value={formatTime(settings.notificationTime)}
          onPress={() => openTimePicker(settings.notificationTime, changeTime)}
        />

        <Text style={styles.group}>{contents.recordGroup}</Text>
        <ListItem
          title={contents.export}
          icon={DownloadIcon}
          onPress={handleExport}
        />
        <ListItem
          title={contents.storage}
          icon={ArchiveIcon}
          trailing="value"
          value={formatPhotoUsage(usage.count, usage.bytes)}
        />
        <Text style={styles.note}>{contents.storageNote}</Text>

        <Text style={styles.group}>{contents.infoGroup}</Text>
        <ListItem
          title={contents.privacy}
          icon={LockIcon}
          onPress={showComingSoon}
        />
        <ListItem
          title={contents.contact}
          icon={MemoIcon}
          onPress={showComingSoon}
        />
        <ListItem
          title={contents.version}
          icon={InfoIcon}
          trailing="value"
          value={APP_VERSION}
        />

        {__DEV__ && <MockDataSection onMessage={toast.show} />}

        <View style={styles.brand}>
          <Text style={styles.logo}>{contents.logo}</Text>
          <Text style={styles.tagline}>{contents.tagline}</Text>
        </View>
      </ScrollView>

      {toast.message && <Toast message={toast.message} style={styles.toast} />}
    </SafeAreaView>
  );
};
