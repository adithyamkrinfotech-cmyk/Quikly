import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { BottomSheet } from '../../../components/ui/BottomSheet';
import { Button } from '../../../components/ui/Button';
import {
  CUISINE_CHOICES,
  DISTANCE_CHOICES,
  SORT_CHOICES,
} from '../../../constants/cuisines';
import { colors } from '../../../theme/colors';
import { radii, spacing } from '../../../theme/spacing';

const SHEET_TITLES = {
  filter: 'Filter Restaurants',
  sort: 'Sort By',
  cuisines: 'Select Cuisine',
  ratings: 'Minimum Rating',
  distance: 'Distance',
};

/**
 * Frontend filter & sorting bottom sheet triggered from the Home FilterBar.
 */
export function FilterSheet({
  visible,
  activeSection = 'filter',
  filters,
  onChangeFilters,
  onReset,
  onClose,
}) {
  const title = SHEET_TITLES[activeSection] || 'Filter Restaurants';

  const showSort = activeSection === 'filter' || activeSection === 'sort';
  const showCuisines = activeSection === 'filter' || activeSection === 'cuisines';
  const showRatings = activeSection === 'filter' || activeSection === 'ratings';
  const showDistance = activeSection === 'filter' || activeSection === 'distance';

  return (
    <BottomSheet visible={visible} onClose={onClose} title={title}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.scroll}
        contentContainerStyle={styles.content}
      >
        {showSort ? (
          <View style={styles.group}>
            <Text style={styles.groupLabel}>Sort By</Text>
            <View style={styles.chipsWrap}>
              {SORT_CHOICES.map(option => {
                const selected = filters.sortBy === option.id;
                return (
                  <Pressable
                    key={option.id}
                    onPress={() =>
                      onChangeFilters({ ...filters, sortBy: option.id })
                    }
                    style={[styles.chip, selected && styles.chipSelected]}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        selected && styles.chipTextSelected,
                      ]}
                    >
                      {option.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        ) : null}

        {showCuisines ? (
          <View style={styles.group}>
            <Text style={styles.groupLabel}>Cuisines</Text>
            <View style={styles.chipsWrap}>
              {CUISINE_CHOICES.map(cuisine => {
                const selected = filters.cuisine === cuisine;
                return (
                  <Pressable
                    key={cuisine}
                    onPress={() =>
                      onChangeFilters({ ...filters, cuisine })
                    }
                    style={[styles.chip, selected && styles.chipSelected]}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        selected && styles.chipTextSelected,
                      ]}
                    >
                      {cuisine}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        ) : null}

        {showRatings ? (
          <View style={styles.group}>
            <Text style={styles.groupLabel}>Ratings</Text>
            <View style={styles.chipsWrap}>
              {[
                { label: 'All Ratings', value: 0 },
                { label: 'Ratings 4.0+', value: 4.0 },
                { label: 'Ratings 4.5+', value: 4.5 },
              ].map(item => {
                const selected = filters.minRating === item.value;
                return (
                  <Pressable
                    key={item.label}
                    onPress={() =>
                      onChangeFilters({ ...filters, minRating: item.value })
                    }
                    style={[styles.chip, selected && styles.chipSelected]}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        selected && styles.chipTextSelected,
                      ]}
                    >
                      {item.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        ) : null}

        {showDistance ? (
          <View style={styles.group}>
            <Text style={styles.groupLabel}>Distance</Text>
            <View style={styles.chipsWrap}>
              {DISTANCE_CHOICES.map(item => {
                const selected = filters.distance === item.id;
                return (
                  <Pressable
                    key={item.id}
                    onPress={() =>
                      onChangeFilters({ ...filters, distance: item.id })
                    }
                    style={[styles.chip, selected && styles.chipSelected]}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        selected && styles.chipTextSelected,
                      ]}
                    >
                      {item.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        ) : null}
      </ScrollView>

      <View style={styles.footer}>
        <Pressable onPress={onReset} style={styles.clearBtn}>
          <Text style={styles.clearText}>Clear All</Text>
        </Pressable>
        <Button
          title="Apply"
          onPress={onClose}
          style={styles.applyBtn}
        />
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  scroll: {
    maxHeight: 340,
  },
  content: {
    paddingBottom: spacing.md,
  },
  group: {
    marginBottom: spacing.lg,
  },
  groupLabel: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textCharcoal,
    marginBottom: spacing.sm,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    backgroundColor: colors.white,
  },
  chipSelected: {
    backgroundColor: colors.authCoral,
    borderColor: colors.authCoral,
  },
  chipText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: colors.textCharcoal,
  },
  chipTextSelected: {
    color: colors.white,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  clearBtn: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    backgroundColor: colors.white,
  },
  clearText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textCharcoal,
  },
  applyBtn: {
    flex: 1,
    backgroundColor: colors.authCoral,
  },
});

export default FilterSheet;
