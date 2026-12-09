import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const OPTIONS = [
  { value: 'small', label: 'A', fontSize: 9 },
  { value: 'medium', label: 'A', fontSize: 12 },
  { value: 'large', label: 'A', fontSize: 15 },
  { value: 'extraLarge', label: 'A', fontSize: 18 },
];

const TextSizePicker = ({ value, onChange }) => (
  <View style={styles.container}>
    {OPTIONS.map(option => {
      const selected = value === option.value;
      return (
        <Pressable
          key={option.value}
          onPress={() => onChange(option.value)}
          style={[styles.option, selected && styles.selectedOption]}
          accessibilityRole="button"
          accessibilityState={{ selected }}
          accessibilityLabel={`${option.value} text size`}
        >
          <Text
            allowFontScaling={false}
            style={[
              styles.optionLabel,
              { fontSize: option.fontSize },
              selected && styles.selectedLabel,
            ]}
          >
            {option.label}
          </Text>
        </Pressable>
      );
    })}
  </View>
);

export default TextSizePicker;

const styles = StyleSheet.create({
  container: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F1F1',
    borderRadius: 6,
    padding: 3,
    marginTop: 7,
  },
  option: {
    flex: 1,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  selectedOption: {
    backgroundColor: '#FF5846',
  },
  optionLabel: {
    color: '#202020',
    lineHeight: 22,
  },
  selectedLabel: {
    color: '#FFFFFF',
  },
});