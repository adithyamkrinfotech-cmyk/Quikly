import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ORDER_FILTERS } from '../hooks/useOrders';

const OrderTabs = ({ value = 'all', onChange }) => (
  <View style={styles.row} accessibilityRole="tablist">
    {ORDER_FILTERS.map(tab => {
      const selected = tab.id === value;
      return (
        <Pressable
          key={tab.id}
          onPress={() => onChange?.(tab.id)}
          style={[styles.tab, selected && styles.tabSelected]}
          accessibilityRole="tab"
          accessibilityState={{ selected }}
        >
          <Text style={[styles.label, selected && styles.labelSelected]}>
            {tab.label}
          </Text>
        </Pressable>
      );
    })}
  </View>
);

export default OrderTabs;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 14,
    paddingBottom: 10,
  },
  tab: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EEDFD6',
  },
  tabSelected: {
    backgroundColor: '#FF5846',
    borderColor: '#FF5846',
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
    color: '#52606A',
  },
  labelSelected: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
