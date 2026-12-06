import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';

import { parseTime, toTime } from '@/domains/settings/utils/settings-storage';

export const openTimePicker = (
  time: string,
  onPick: (time: string) => void,
) => {
  const { hour, minute } = parseTime(time);
  const value = new Date();
  value.setHours(hour, minute, 0, 0);

  DateTimePickerAndroid.open({
    value,
    mode: 'time',
    is24Hour: false,
    onValueChange: (_event, date) => onPick(toTime(date)),
  });
};
