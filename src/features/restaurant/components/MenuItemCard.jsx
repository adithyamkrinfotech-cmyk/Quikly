import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { VegBadge } from '../../../components/ui/Badge';
import { colors } from '../../../theme/colors';
import { radii, spacing } from '../../../theme/spacing';

export function MenuItemCard({
  item,
  quantity = 0,
  onAdd,
  onSelectAdd,
  onDecrement,
  onPressDetails,
  onUnavailable,
}) {
  const unavailable = !item.available;

  return (
    <View style={styles.card}>
      <View style={styles.copy}>
        <VegBadge isVeg={item.isVeg} />
        <Pressable
          onPress={() => onPressDetails(item)}
          accessibilityRole="button"
        >
          <Text style={styles.name}>{item.name}</Text>
        </Pressable>
        <Text style={styles.description} numberOfLines={2}>
          {item.description}
          <Text style={styles.more} onPress={() => onPressDetails(item)}>
            {' '}
            See More
          </Text>
        </Text>
        <Text style={styles.price}>₹{item.price}</Text>
      </View>

      <View style={styles.photoColumn}>
        <Pressable
          onPress={() =>
            unavailable ? onUnavailable(item) : onPressDetails(item)
          }
          accessibilityRole="button"
          accessibilityLabel={
            unavailable ? `${item.name} out of stock` : `View ${item.name}`
          }
        >
          <Image
            source={item.image}
            resizeMode="cover"
            style={[styles.image, unavailable && styles.unavailableImage]}
          />
        </Pressable>
        {unavailable ? (
          <Pressable
            onPress={() => onUnavailable(item)}
            style={styles.unavailableButton}
            accessibilityRole="button"
          >
            <Text style={styles.unavailableText}>Out of Stock</Text>
          </Pressable>
        ) : quantity > 0 ? (
          <View style={styles.stepper}>
            <Pressable
              onPress={() => onDecrement(item)}
              style={styles.stepButton}
              accessibilityRole="button"
              accessibilityLabel={`Remove one ${item.name}`}
            >
              <Text style={styles.stepText}>−</Text>
            </Pressable>
            <Text style={styles.quantity}>{quantity}</Text>
            <Pressable
              onPress={() => onAdd(item)}
              style={styles.stepButton}
              accessibilityRole="button"
              accessibilityLabel={`Add one ${item.name}`}
            >
              <Text style={styles.stepText}>+</Text>
            </Pressable>
          </View>
        ) : (
          <Pressable
            onPress={() => (onSelectAdd || onAdd)(item)}
            style={styles.addButton}
            accessibilityRole="button"
            accessibilityLabel={`Add ${item.name}`}
          >
            <Text style={styles.addText}>Add Item</Text>
          </Pressable>
        )}
        {item.customisable ? (
          <Text style={styles.customisable}>Customisable</Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 172,
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: '#F0ECE9',
    flexDirection: 'row',
    gap: spacing.md,
  },
  copy: {
    flex: 1,
    alignItems: 'flex-start',
  },
  name: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '600',
    color: colors.textCharcoal,
    marginTop: spacing.sm,
  },
  description: {
    fontSize: 10,
    lineHeight: 14,
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },
  more: {
    color: colors.textCharcoal,
    fontWeight: '600',
  },
  price: {
    color: colors.textCharcoal,
    fontSize: 11,
    fontWeight: '700',
    marginTop: spacing.md,
  },
  photoColumn: {
    width: 118,
    alignItems: 'center',
  },
  image: {
    width: 118,
    height: 95,
    borderRadius: radii.sm,
    backgroundColor: '#F1E3D7',
  },
  unavailableImage: {
    opacity: 0.45,
  },
  addButton: {
    minWidth: 90,
    height: 31,
    marginTop: -spacing.md,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: radii.sm,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addText: {
    fontSize: 11,
    color: colors.primary,
    fontWeight: '500',
  },
  stepper: {
    height: 31,
    minWidth: 94,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: -spacing.md,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: radii.sm,
    backgroundColor: colors.white,
    overflow: 'hidden',
  },
  stepButton: {
    width: 28,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
  },
  stepText: {
    color: colors.white,
    fontSize: 19,
    lineHeight: 22,
  },
  quantity: {
    minWidth: 28,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '600',
    color: colors.textCharcoal,
  },
  unavailableButton: {
    height: 31,
    marginTop: -spacing.md,
    borderWidth: 1,
    borderColor: '#9AA8B8',
    borderRadius: radii.sm,
    paddingHorizontal: spacing.sm,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unavailableText: {
    fontSize: 10,
    color: '#78899D',
    fontWeight: '500',
  },
  customisable: {
    color: '#8290A2',
    fontSize: 9,
    marginTop: spacing.xs,
  },
});

export default MenuItemCard;
