import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AccessibleText from '../../profile/components/AccessibleText';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'credits', label: 'Credits' },
  { key: 'debits', label: 'Debits' },
];

const TxnFilter = ({ value, onChange }) => (
  <View style={styles.container}>
    {FILTERS.map(filter => {
      const selected = value === filter.key;
      return (
        <Pressable
          key={filter.key}
          onPress={() => onChange(filter.key)}
          style={[styles.button, selected && styles.selectedButton]}
          accessibilityRole="button"
          accessibilityState={{ selected }}
        >
          <AccessibleText
            style={[styles.label, selected && styles.selectedLabel]}
          >
            {filter.label}
          </AccessibleText>
        </Pressable>
      );
    })}
  </View>
);

export default TxnFilter;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 5,
    marginBottom: 10,
  },
  button: {
    flex: 1,
    minHeight: 27,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#FF5846',
    borderRadius: 6,
    backgroundColor: 'transparent',
  },
  selectedButton: {
    backgroundColor: '#FF5846',
  },
  label: {
    fontSize: 9,
    color: '#FF5846',
  },
  selectedLabel: {
    color: '#FFFFFF',
  },
});