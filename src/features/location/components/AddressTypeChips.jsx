import React from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { ADDRESS_TYPES } from '../../../models/address';
import { colors } from '../../../theme/colors';
import { radii, spacing } from '../../../theme/spacing';

const PRIMARY_CHIPS = [ADDRESS_TYPES.HOME, ADDRESS_TYPES.OFFICE];

/**
 * Address type selector matching Screen 3: Home, Office, and Other: Parents Home.
 */
export function AddressTypeChips({
  selectedType,
  otherLabel,
  onSelectType,
  onChangeOtherLabel,
}) {
  const isOtherSelected = selectedType === ADDRESS_TYPES.OTHER;

  return (
    <View style={styles.row}>
      {PRIMARY_CHIPS.map(type => {
        const isActive = selectedType === type;
        return (
          <Pressable
            key={type}
            onPress={() => onSelectType(type)}
            accessibilityRole="radio"
            accessibilityState={{ selected: isActive }}
            accessibilityLabel={type}
            style={[
              styles.chip,
              isActive ? styles.chipActive : styles.chipInactive,
            ]}
          >
            <Text
              style={[
                styles.chipText,
                isActive ? styles.chipTextActive : styles.chipTextInactive,
              ]}
            >
              {type}
            </Text>
          </Pressable>
        );
      })}

      <Pressable
        onPress={() => onSelectType(ADDRESS_TYPES.OTHER)}
        accessibilityRole="radio"
        accessibilityState={{ selected: isOtherSelected }}
        accessibilityLabel="Other address type"
        style={[
          styles.otherWrap,
          isOtherSelected && styles.otherWrapActive,
        ]}
      >
        <Text
          style={[
            styles.otherPrefix,
            isOtherSelected && styles.otherPrefixActive,
          ]}
        >
          Other:{' '}
        </Text>
        <TextInput
          value={otherLabel}
          onFocus={() => onSelectType(ADDRESS_TYPES.OTHER)}
          onChangeText={text => {
            if (!isOtherSelected) {
              onSelectType(ADDRESS_TYPES.OTHER);
            }
            onChangeOtherLabel(text);
          }}
          placeholder="Parents Home"
          placeholderTextColor={colors.textMuted}
          style={[
            styles.otherInput,
            isOtherSelected && styles.otherInputActive,
          ]}
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  chip: {
    minWidth: 92,
    height: 36,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
  },
  chipActive: {
    backgroundColor: colors.primary,
  },
  chipInactive: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.inputBorder,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '500',
  },
  chipTextActive: {
    color: colors.white,
  },
  chipTextInactive: {
    color: colors.textCharcoal,
  },
  otherWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#CBD5E1',
    paddingBottom: 4,
    marginLeft: spacing.xs,
  },
  otherWrapActive: {
    borderBottomColor: colors.primary,
    borderBottomWidth: 1.5,
  },
  otherPrefix: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  otherPrefixActive: {
    color: colors.primary,
    fontWeight: '600',
  },
  otherInput: {
    flex: 1,
    fontSize: 12.5,
    color: colors.textCharcoal,
    paddingVertical: 0,
  },
  otherInputActive: {
    fontWeight: '600',
    color: colors.textCharcoal,
  },
});

export default AddressTypeChips;
