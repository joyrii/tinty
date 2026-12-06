import { StyleSheet } from 'react-native';

import { color, space, text } from '@/shared/styles/tokens';

const WEEKDAY_WIDTH = 44;
const SUNDAY_INDEX = 0;

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: color.bg.canvas,
  },

  content: {
    paddingTop: space.xs,
    paddingHorizontal: space.xl,
    paddingBottom: space['3xl'],
  },

  monthNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  monthTitle: {
    ...text.titleMd,
    color: color.text.primary,
  },

  hidden: {
    opacity: 0,
  },

  weekdays: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: space.md,
  },

  weekday: {
    width: WEEKDAY_WIDTH,
    textAlign: 'center',
    ...text.caption,
    color: color.text.tertiary,
  },

  sunday: {
    color: color.status.danger,
  },

  calendar: {
    gap: space.xs,
    marginTop: space.sm,
  },

  week: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  recap: {
    marginTop: space['2xl'],
  },

  empty: {
    marginTop: space['2xl'],
  },
});

export const getNavStyles = (visible: boolean) => {
  if (visible) return undefined;
  return styles.hidden;
};

export const getWeekdayStyles = (index: number) => {
  if (index === SUNDAY_INDEX) return styles.sunday;
  return undefined;
};
