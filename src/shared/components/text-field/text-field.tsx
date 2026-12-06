import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';

import {
  getFieldStyles,
  getTextFieldState,
  styles,
} from '@/shared/components/text-field/text-field.styles';
import { brandPoint, color, type Point } from '@/shared/styles/tokens';

type TextFieldProps = {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  limit: number;
  placeholder?: string;
  disabled?: boolean;
  point?: Point;
};

export const TextField = ({
  label,
  value,
  onChangeText,
  limit,
  placeholder,
  disabled = false,
  point = brandPoint,
}: TextFieldProps) => {
  const [focused, setFocused] = useState(false);

  const over = value.length > limit;
  const state = getTextFieldState(focused, over, disabled);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        style={[styles.field, getFieldStyles(state, point)]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={color.text.tertiary}
        editable={!disabled}
        multiline
        submitBehavior="blurAndSubmit"
        cursorColor={point.strong}
        selectionColor={point.line}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        accessibilityLabel={label}
      />

      <View style={styles.helper}>
        <Text style={styles.message}>
          {over ? `${limit}자까지 쓸 수 있어요` : ''}
        </Text>
        <Text style={[styles.counter, over && styles.counterError]}>
          {value.length}/{limit}
        </Text>
      </View>
    </View>
  );
};
