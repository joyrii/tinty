import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { GridCapture } from '@/domains/grid/components/grid-capture/grid-capture';
import { GridPreview } from '@/domains/grid/components/grid-preview/grid-preview';
import { LayoutOption } from '@/domains/grid/components/layout-option/layout-option';
import {
  type SaveResult,
  useGridExport,
} from '@/domains/grid/hooks/use-grid-export';
import { borderOptions } from '@/domains/grid/utils/grid-border';
import { getGridSettings } from '@/domains/grid/utils/grid-settings';
import { useRecord } from '@/domains/record/hooks/use-record';
import { type GridSettings } from '@/domains/record/utils/record-storage';
import { useTodayColor } from '@/domains/today-color/hooks/use-today-color';
import {
  EDIT_ICON_SIZE,
  PREVIEW_WIDTH,
  styles,
} from '@/pages/grid/grid.styles';
import {
  contents,
  getLayoutCaption,
  saveMessages,
} from '@/pages/grid/grid-contents';
import {
  CheckIcon,
  DownloadIcon,
  EditIcon,
  ShareIcon,
} from '@/shared/assets/icons';
import { Button } from '@/shared/components/button/button';
import { Chip } from '@/shared/components/chip/chip';
import { IconButton } from '@/shared/components/icon-button/icon-button';
import { Toast } from '@/shared/components/toast/toast';
import { useToast } from '@/shared/components/toast/use-toast';
import { TopAppBar } from '@/shared/components/top-app-bar/top-app-bar';
import { color, gridImage, limits } from '@/shared/styles/tokens';
import { toDateKey } from '@/shared/utils/date';

export const Grid = () => {
  const router = useRouter();
  const { date } = useLocalSearchParams<{ date?: string }>();
  const dateKey = date ?? toDateKey(new Date());

  const { point } = useTodayColor(dateKey);
  const { photos, grid, updateGrid } = useRecord(dateKey);

  const settings = getGridSettings(grid, photos.length);

  const { captureTarget, save, share } = useGridExport();
  const toast = useToast();
  const [saveType, setSaveType] = useState<SaveResult>('saved');

  const photoUris = photos.map((photo) => photo.uri);

  const change = (next: Partial<GridSettings>) =>
    updateGrid({ ...settings, ...next });

  const handleSave = async () => {
    const result = await save();
    setSaveType(result);
    toast.show(saveMessages[result].message);
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <TopAppBar
        title={contents.title}
        type="back"
        action={
          <IconButton
            icon={CheckIcon}
            accessibilityLabel={contents.done}
            onPress={router.back}
          />
        }
      />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.preview}>
          <GridPreview
            photos={photoUris}
            layout={settings.layout}
            border={settings.border}
            point={point}
            width={PREVIEW_WIDTH}
          />
        </View>

        <View style={styles.dayLine}>
          <EditIcon
            width={EDIT_ICON_SIZE}
            height={EDIT_ICON_SIZE}
            color={color.icon.secondary}
          />
          <TextInput
            style={styles.dayLineInput}
            value={settings.dayLine}
            onChangeText={(dayLine) => change({ dayLine })}
            placeholder={contents.dayLinePlaceholder}
            placeholderTextColor={color.text.tertiary}
            maxLength={limits.dayLine}
            cursorColor={point.strong}
            selectionColor={point.line}
            accessibilityLabel={contents.dayLinePlaceholder}
          />
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHead}>
            <Text style={styles.sectionTitle}>{contents.layout}</Text>
            <Text style={styles.caption}>
              {getLayoutCaption(photos.length)}
            </Text>
          </View>
          <View style={styles.layouts} accessibilityRole="radiogroup">
            {gridImage.layouts.map((layout) => (
              <LayoutOption
                key={layout}
                layout={layout}
                selected={settings.layout === layout}
                point={point}
                onPress={() => change({ layout })}
              />
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{contents.border}</Text>
          <View style={styles.borders}>
            {borderOptions.map(({ key, label }) => (
              <Chip
                key={key}
                label={label}
                selected={settings.border === key}
                point={point}
                onPress={() => change({ border: key })}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <Button
          label={contents.share}
          variant="secondary"
          size="lg"
          icon={ShareIcon}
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

      <GridCapture
        ref={captureTarget}
        photos={photoUris}
        settings={settings}
        point={point}
      />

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
