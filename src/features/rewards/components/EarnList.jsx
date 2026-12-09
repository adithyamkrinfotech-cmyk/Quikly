import React from 'react';
import { StyleSheet, View } from 'react-native';
import AccessibleText from '../../profile/components/AccessibleText';

const EARNING_METHODS = [
  { title: 'Place an order', valueKey: 'order' },
  { title: 'Rate your order', valueKey: 'review' },
  { title: 'Refer a friend', valueKey: 'referral' },
];

const EarnList = ({ rules = {} }) => (
  <View style={styles.card}>
    <AccessibleText style={styles.heading}>Ways to Earn</AccessibleText>
    {EARNING_METHODS.map((method, index) => (
      <View
        key={method.valueKey}
        style={[styles.row, index === EARNING_METHODS.length - 1 && styles.lastRow]}
      >
        <AccessibleText style={styles.label}>{method.title}</AccessibleText>
        <AccessibleText style={styles.value}>
          {rules[method.valueKey] || '—'}
        </AccessibleText>
      </View>
    ))}
  </View>
);

export default EarnList;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 9,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#F1E8E2',
  },
  heading: {
    fontSize: 9,
    fontWeight: '600',
    color: '#30343A',
    marginBottom: 4,
  },
  row: {
    minHeight: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ECECEC',
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  label: {
    fontSize: 8,
    color: '#626970',
  },
  value: {
    fontSize: 8,
    fontWeight: '600',
    color: '#30343A',
  },
});