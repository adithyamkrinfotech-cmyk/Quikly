import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { VegBadge } from '../../../components/ui/Badge';
import { colors } from '../../../theme/colors';
import { radii, spacing } from '../../../theme/spacing';

const FILTERS = ['All', 'Veg', 'Non Veg'];

export function VegFilter({ value, onChange }) {
  return (
    <View style={styles.row}>
      {FILTERS.map(filter => {
        const selected = value === filter;
        return (
          <Pressable
            key={filter}
            onPress={() => onChange(filter)}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            style={[styles.chip, selected && styles.selectedChip]}
          >
            {filter !== 'All' ? <VegBadge isVeg={filter === 'Veg'} /> : null}
            <Text style={[styles.label, selected && styles.selectedLabel]}>
              {filter}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  chip: {
    minHeight: 22,
    borderWidth: 1,
    borderColor: '#C8CDD2',
    borderRadius: radii.sm,
    backgroundColor: colors.white,
    paddingHorizontal: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  selectedChip: {
    backgroundColor: colors.textCharcoal,
    borderColor: colors.textCharcoal,
  },
  label: {
    color: colors.textCharcoal,
    fontSize: 11,
    fontWeight: '500',
  },
  selectedLabel: {
    color: colors.white,
  },
});

export default VegFilter;
