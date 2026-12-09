import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AppIcon } from '../../../components/ui/Badge';
import { colors } from '../../../theme/colors';
import { radii, spacing } from '../../../theme/spacing';

export function FloatingCartBar({
  itemCount,
  total,
  bottomInset = 0,
  onPress,
}) {
  if (!itemCount) {
    return null;
  }

  return (
    <View
      style={[
        styles.dock,
        { paddingBottom: Math.max(bottomInset, spacing.md) },
      ]}
    >
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={`View cart, ${itemCount} items, ₹${total}`}
        style={styles.bar}
      >
        <Text style={styles.summary}>
          {itemCount} {itemCount === 1 ? 'Item' : 'Items'} | ₹{total}
        </Text>
        <View style={styles.action}>
          <Text style={styles.actionText}>Proceed To Cart</Text>
          <AppIcon name="chevronRight" size={17} color={colors.white} />
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  dock: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    backgroundColor: colors.white,
    borderTopLeftRadius: radii.lg,
    borderTopRightRadius: radii.lg,
  },
  bar: {
    minHeight: 50,
    borderRadius: radii.sm,
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  summary: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '500',
  },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  actionText: {
    color: colors.white,
    fontSize: 12.5,
    fontWeight: '600',
  },
});

export default FloatingCartBar;
