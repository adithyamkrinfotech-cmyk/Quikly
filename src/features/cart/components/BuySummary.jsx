import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const BuySummary = ({
  itemTotal = 0,
  discount = 0,
  deliveryCharge = 0,
  packagingCharge = 0,
  taxes = 0,
  totalCost = 0,
}) => {
  const rows = [
    { label: 'Item Total', value: `₹ ${itemTotal}`, isDiscount: false },
    {
      label: 'Discount',
      value: discount > 0 ? `- ₹ ${discount}` : '₹ 0',
      isDiscount: discount > 0,
    },
    ...(deliveryCharge > 0
      ? [
        {
          label: 'Delivery Charge',
          value: `₹ ${deliveryCharge}`,
          isDiscount: false,
        },
      ]
      : []),
    {
      label: 'Packaging Charge',
      value: `₹ ${packagingCharge}`,
      isDiscount: false,
    },
    { label: 'Taxes', value: `₹ ${taxes}`, isDiscount: false },
  ];

  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Buy Summary</Text>

      <View style={styles.rowsContainer}>
        {rows.map(row => (
          <View key={row.label} style={styles.row}>
            <Text style={styles.label}>{row.label}</Text>
            <Text
              style={[styles.value, row.isDiscount && styles.discountValue]}
            >
              {row.value}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.divider} />

      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total Cost</Text>
        <Text style={styles.totalValue}>₹ {totalCost}</Text>
      </View>
    </View>
  );
};

export default BuySummary;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#F3EAE4',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  heading: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F1F1F',
    marginBottom: 10,
  },
  rowsContainer: {
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: 13,
    color: '#5E5E5E',
  },
  value: {
    fontSize: 13.5,
    fontWeight: '500',
    color: '#1F1F1F',
  },
  discountValue: {
    color: '#4285F4',
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#F0ECE9',
    marginVertical: 11,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#1F1F1F',
  },
  totalValue: {
    fontSize: 15.5,
    fontWeight: '700',
    color: '#1F1F1F',
  },
});
