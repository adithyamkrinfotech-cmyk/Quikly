import React from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

const AddressTypeChips = ({
  selectedType,
  customLabel,
  onSelectType,
  onChangeCustomLabel,
}) => {
  const isHome = selectedType === 'Home';
  const isOffice = selectedType === 'Office';
  const isOther = selectedType === 'Other';

  return (
    <View style={styles.row}>
      <Pressable
        onPress={() => onSelectType('Home')}
        style={[styles.chip, isHome ? styles.chipActive : styles.chipInactive]}
        accessibilityRole="button"
        accessibilityState={{ selected: isHome }}
      >
        <Text
          style={[
            styles.chipText,
            isHome ? styles.chipTextActive : styles.chipTextInactive,
          ]}
        >
          Home
        </Text>
      </Pressable>

      <Pressable
        onPress={() => onSelectType('Office')}
        style={[styles.chip, isOffice ? styles.chipActive : styles.chipInactive]}
        accessibilityRole="button"
        accessibilityState={{ selected: isOffice }}
      >
        <Text
          style={[
            styles.chipText,
            isOffice ? styles.chipTextActive : styles.chipTextInactive,
          ]}
        >
          Office
        </Text>
      </Pressable>

      <Pressable
        onPress={() => onSelectType('Other')}
        style={[
          styles.otherContainer,
          isOther && styles.otherContainerActive,
        ]}
        accessibilityRole="button"
        accessibilityState={{ selected: isOther }}
      >
        <Text
          style={[
            styles.otherPrefix,
            isOther && styles.otherPrefixActive,
          ]}
        >
          Other:{' '}
        </Text>
        <TextInput
          value={customLabel}
          onChangeText={text => {
            if (!isOther) {
              onSelectType('Other');
            }
            onChangeCustomLabel(text);
          }}
          onFocus={() => {
            if (!isOther) {
              onSelectType('Other');
            }
          }}
          placeholder="Parents Home"
          placeholderTextColor="#9A9A9A"
          style={styles.otherInput}
          maxLength={24}
        />
      </Pressable>
    </View>
  );
};

export default AddressTypeChips;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 6,
    borderWidth: 1,
  },
  chipActive: {
    backgroundColor: '#F05236',
    borderColor: '#F05236',
  },
  chipInactive: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E2E2E2',
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
  chipTextInactive: {
    color: '#555555',
  },
  otherContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E2E2',
    paddingVertical: 4,
    paddingHorizontal: 4,
  },
  otherContainerActive: {
    borderBottomColor: '#F05236',
  },
  otherPrefix: {
    fontSize: 11.5,
    color: '#666666',
    fontWeight: '500',
  },
  otherPrefixActive: {
    color: '#F05236',
    fontWeight: '600',
  },
  otherInput: {
    flex: 1,
    fontSize: 11.5,
    color: '#1F1F1F',
    paddingVertical: 0,
    paddingHorizontal: 2,
  },
});
