import { Image, Text, View } from 'react-native';

import {
  getMoreStyles,
  getMoreTextStyles,
  getThemeStyles,
  MAX_PHOTOS,
  styles,
  TodayColorCardState,
} from '@/domains/home/components/today-color-card/today-color-card.styles';
import { contents } from '@/domains/home/components/today-color-card/today-color-card-contents';
import { Button } from '@/shared/components/button/button';
import { Character } from '@/shared/components/character/character';
import { brandPoint, Point } from '@/shared/styles/tokens';

const getEyebrow = (state: TodayColorCardState) => {
  if (state !== 'closed') return '오늘의 색';
  const today = new Date();
  return `${today.getMonth() + 1}월 ${today.getDate()}일의 색`;
};

type TodayColorCardProps = {
  state: TodayColorCardState;
  onPress: () => void;
  photos?: string[];
  point?: Point;
};

export const TodayColorCard = ({
  state,
  onPress,
  photos = [],
  point = brandPoint,
}: TodayColorCardProps) => {
  const theme = getThemeStyles(state, point);
  const { hand, button } = contents[state];

  const shownPhotos = photos.slice(0, MAX_PHOTOS);
  const moreCount = photos.length - shownPhotos.length;

  return (
    <View style={[styles.card, theme.card]}>
      <Text style={[styles.eyebrow, theme.eyebrow]}>{getEyebrow(state)}</Text>

      <View style={styles.stage}>
        <View style={[styles.circle, theme.circle]} />
        <View style={styles.character}>
          <Character color={theme.characterColor} />
        </View>
      </View>

      <Text style={[styles.hand, theme.hand]}>{hand}</Text>

      {state === 'recorded' && photos.length > 0 && (
        <View style={styles.photos}>
          {shownPhotos.map((uri) => (
            <Image key={uri} source={{ uri }} style={styles.photo} />
          ))}
          {moreCount > 0 && (
            <View style={[styles.photo, styles.more, getMoreStyles(point)]}>
              <Text style={getMoreTextStyles(point)}>+{moreCount}</Text>
            </View>
          )}
        </View>
      )}

      <Button
        {...button}
        point={theme.buttonPoint}
        onPress={onPress}
        style={styles.button}
      />
    </View>
  );
};
