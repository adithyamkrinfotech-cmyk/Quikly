import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { AppIcon } from '../../../components/ui/Badge';
import { colors } from '../../../theme/colors';
import { radii, spacing } from '../../../theme/spacing';

/**
 * Horizontally scrollable coral filter & sorting bar (Filter, Sort, Cuisines, Ratings 4.0+, Distance).
 */
export function FilterBar({
  options = [],
  activeFilterIds = [],
  onPressFilter,
}) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      {options.map(option => {
        const isActive = activeFilterIds.includes(option.id);
        return (
          <Pressable
            key={option.id}
            onPress={() => onPressFilter?.(option.id)}
            style={({ pressed }) => [
              styles.pill,
              isActive && styles.pillActive,
              pressed && styles.pressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel={option.label}
          >
            {option.hasFilterIcon ? (
              <AppIcon name="filter" size={14} color={colors.white} />
            ) : null}
            <Text style={styles.pillText} numberOfLines={1}>
              {option.label}
            </Text>
            {option.hasDropdown ? (
              <AppIcon name="chevronDown" size={11} color={colors.white} />
            ) : null}
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.xl,
    gap: spacing.sm,
  },
  pill: {
    height: 32,
    backgroundColor: colors.authCoral,
    borderRadius: radii.sm,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  pillActive: {
    backgroundColor: colors.primaryDark,
  },
  pressed: {
    opacity: 0.88,
  },
  pillText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: colors.white,
  },
});

export default FilterBar;
