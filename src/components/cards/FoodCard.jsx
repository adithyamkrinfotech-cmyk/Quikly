import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../../theme/colors';
import { shadows } from '../../theme/shadows';
import { radii, spacing } from '../../theme/spacing';
import { VegBadge } from '../ui/Badge';

/**
 * Horizontal "Order Again" food card matching the Home Screen reference.
 */
export const FoodCard = React.memo(function FoodCard({
  item,
  quantity = 0,
  onAdd,
  onDecrement,
  onPressCustomise,
}) {
  return (
    <View style={[styles.card, shadows.card]}>
      <View style={styles.leftCol}>
        <Text style={styles.restaurantName} numberOfLines={1}>
          {item.restaurantName}
        </Text>

        <View style={styles.dishRow}>
          <VegBadge isVeg={item.isVeg !== false} />
          <Text style={styles.dishName} numberOfLines={1}>
            {item.dishName}
          </Text>
        </View>

        <Text style={styles.price}>₹{item.price}</Text>

        {quantity > 0 ? (
          <View style={styles.stepperRow}>
            <Pressable
              onPress={() => onDecrement?.(item)}
              hitSlop={6}
              accessibilityRole="button"
              accessibilityLabel={`Remove one ${item.dishName}`}
              style={styles.stepperBtn}
            >
              <Text style={styles.stepperBtnText}>-</Text>
            </Pressable>
            <Text style={styles.stepperQty}>{quantity}</Text>
            <Pressable
              onPress={() => onAdd?.(item)}
              hitSlop={6}
              accessibilityRole="button"
              accessibilityLabel={`Add one more ${item.dishName}`}
              style={styles.stepperBtn}
            >
              <Text style={styles.stepperBtnText}>+</Text>
            </Pressable>
          </View>
        ) : (
          <Pressable
            onPress={() => onAdd?.(item)}
            accessibilityRole="button"
            accessibilityLabel={`Add ${item.dishName}`}
            style={({ pressed }) => [
              styles.addButton,
              pressed && styles.addButtonPressed,
            ]}
          >
            <Text style={styles.addButtonText}>ADD</Text>
          </Pressable>
        )}
      </View>

      <View style={styles.rightCol}>
        <Image
          source={item.image}
          resizeMode="cover"
          style={styles.dishImage}
          accessibilityIgnoresInvertColors
        />
        {item.customisable ? (
          <Pressable
            onPress={() => onPressCustomise?.(item)}
            hitSlop={6}
            accessibilityRole="button"
            accessibilityLabel={`Customise ${item.dishName}`}
          >
            <Text style={styles.customisableText}>Customisable</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
});

export const OrderAgainCard = FoodCard;

const styles = StyleSheet.create({
  card: {
    width: 260,
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: '#EFE6E0',
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginRight: spacing.md,
  },
  leftCol: {
    flex: 1,
    paddingRight: spacing.sm,
  },
  restaurantName: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textCharcoal,
  },
  dishRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  dishName: {
    flex: 1,
    fontSize: 12.5,
    color: colors.textSecondary,
  },
  price: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textCharcoal,
    marginTop: 6,
  },
  addButton: {
    marginTop: spacing.sm,
    alignSelf: 'flex-start',
    backgroundColor: colors.authCoral,
    borderRadius: radii.sm,
    minWidth: 78,
    height: 30,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonPressed: {
    opacity: 0.88,
  },
  addButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.white,
    letterSpacing: 0.4,
  },
  stepperRow: {
    marginTop: spacing.sm,
    alignSelf: 'flex-start',
    backgroundColor: colors.authCoral,
    borderRadius: radii.sm,
    minWidth: 78,
    height: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.sm,
  },
  stepperBtn: {
    paddingHorizontal: 4,
  },
  stepperBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.white,
  },
  stepperQty: {
    fontSize: 12.5,
    fontWeight: '700',
    color: colors.white,
    marginHorizontal: 4,
  },
  rightCol: {
    alignItems: 'center',
  },
  dishImage: {
    width: 84,
    height: 66,
    borderRadius: radii.md - 2,
  },
  customisableText: {
    fontSize: 10.5,
    color: colors.textSecondary,
    marginTop: 5,
  },
});

export default FoodCard;
