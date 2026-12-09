import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { VegBadge } from '../../../components/ui/Badge';
import { colors } from '../../../theme/colors';
import { radii, spacing } from '../../../theme/spacing';

export function OptionGroup({ group, selected, onSelect }) {
  return (
    <View style={styles.card}>
      <View style={styles.heading}>
        <Text style={styles.title}>{group.title}</Text>
        {group.required ? <Text style={styles.required}>Required</Text> : null}
      </View>
      <Text style={styles.prompt}>
        {group.required ? 'Select any 1 option' : 'Choose your options'}
      </Text>
      <View style={styles.divider} />
      {group.options.map(option => {
        const checked = group.multiple
          ? (selected || []).includes(option.id)
          : selected === option.id;
        return (
          <Pressable
            key={option.id}
            onPress={() => onSelect(option.id)}
            style={styles.optionRow}
            accessibilityRole="radio"
            accessibilityState={{ selected: checked }}
          >
            <VegBadge isVeg />
            <Text style={[styles.optionName, checked && styles.selectedName]}>
              {option.label}
            </Text>
            {option.price ? (
              <Text style={styles.optionPrice}>₹{option.price}</Text>
            ) : null}
            <View style={[styles.radio, checked && styles.radioSelected]}>
              {checked ? <View style={styles.radioDot} /> : null}
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: spacing.md,
    marginTop: 9,
    paddingHorizontal: spacing.sm,
    paddingTop: 9,
    paddingBottom: 9,
    backgroundColor: colors.white,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: '#E8E3E0',
  },
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    color: colors.textCharcoal,
    fontSize: 13,
    fontWeight: '600',
  },
  required: {
    color: colors.textCharcoal,
    fontSize: 9,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: '#BCC5D0',
  },
  prompt: {
    color: colors.textSecondary,
    fontSize: 11,
    marginTop: spacing.xs,
    marginBottom: spacing.xs,
  },
  divider: {
    height: 1,
    borderStyle: 'dashed',
    borderWidth: 0.6,
    borderColor: '#D5D9E1',
    marginBottom: spacing.xs,
  },
  optionRow: {
    minHeight: 31,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  optionName: {
    flex: 1,
    color: colors.textSecondary,
    fontSize: 11,
  },
  selectedName: {
    color: colors.textCharcoal,
    fontWeight: '500',
  },
  optionPrice: {
    color: colors.textSecondary,
    fontSize: 10,
    marginRight: spacing.sm,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ACBAC9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: colors.primary,
    borderWidth: 5,
  },
  radioDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.white,
  },
});

export default OptionGroup;
