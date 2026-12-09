import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { colors } from '../../../theme/colors';
import { spacing } from '../../../theme/spacing';

/**
 * Two-dot pagination indicator for the onboarding intro slides.
 */
export function PaginationDots({ total = 2, activeIndex = 0, onSelect }) {
  return (
    <View style={styles.row} accessibilityRole="tablist">
      {Array.from({ length: total }).map((_, index) => {
        const isActive = index === activeIndex;
        return (
          <Pressable
            key={index}
            onPress={onSelect ? () => onSelect(index) : undefined}
            hitSlop={8}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            accessibilityLabel={`Slide ${index + 1} of ${total}`}
            style={[
              styles.dot,
              isActive ? styles.activeDot : styles.inactiveDot,
            ]}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  activeDot: {
    backgroundColor: colors.primary,
  },
  inactiveDot: {
    backgroundColor: colors.dotInactive,
  },
});

export default PaginationDots;
