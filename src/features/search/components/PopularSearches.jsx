import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors } from '../../../theme/colors';
import { radii, spacing } from '../../../theme/spacing';
import { SectionHeader } from '../../home/components/SectionHeader';

/**
 * Horizontally scrollable coral Popular Searches chip strip.
 */
export function PopularSearches({ searches = [], onSelectSearch }) {
  if (!searches.length) {
    return null;
  }

  return (
    <View style={styles.container}>
      <SectionHeader title="Popular Searches" titleStyle={styles.sectionTitle} />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.chipsRow}
      >
        {searches.map(label => (
          <Pressable
            key={label}
            onPress={() => onSelectSearch?.(label)}
            accessibilityRole="button"
            accessibilityLabel={`Popular search ${label}`}
            style={({ pressed }) => [styles.chip, pressed && styles.pressed]}
          >
            <Text style={styles.chipText} numberOfLines={1}>
              {label}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: spacing.lg,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textCharcoal,
    letterSpacing: 0,
  },
  chipsRow: {
    paddingHorizontal: spacing.xl,
    gap: spacing.sm,
  },
  chip: {
    height: 32,
    backgroundColor: colors.authCoral,
    borderRadius: radii.sm,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.88,
  },
  chipText: {
    fontSize: 12.5,
    fontWeight: '500',
    color: colors.white,
  },
});

export default PopularSearches;
