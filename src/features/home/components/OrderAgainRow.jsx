import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { FoodCard } from '../../../components/cards/FoodCard';
import { spacing } from '../../../theme/spacing';

export function OrderAgainRow({
  items = [],
  cartItemsById = {},
  onAddItem,
  onDecrementItem,
  onPressCustomise,
}) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      {items.map(item => (
        <FoodCard
          key={item.id}
          item={item}
          quantity={cartItemsById[item.id]?.quantity || 0}
          onAdd={onAddItem}
          onDecrement={onDecrementItem}
          onPressCustomise={onPressCustomise}
        />
      ))}
    </ScrollView>
  );
}

export const OrderAgainSection = OrderAgainRow;

const styles = StyleSheet.create({
  content: {
    paddingLeft: spacing.xl,
    paddingRight: spacing.md,
  },
});

export default OrderAgainRow;
