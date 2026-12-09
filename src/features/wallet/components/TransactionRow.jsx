import React from 'react';
import { StyleSheet, View } from 'react-native';
import AccessibleText from '../../profile/components/AccessibleText';

const TransactionRow = ({ title, reference, date, amount }) => {
  const isCredit = amount > 0;
  const formattedAmount =
    typeof amount === 'number' && Number.isFinite(amount)
      ? `${isCredit ? '+' : '−'}₹${Math.abs(amount).toLocaleString('en-IN')}`
      : '₹—';

  return (
    <View style={styles.row}>
      <View style={[styles.icon, isCredit ? styles.creditIcon : styles.debitIcon]}>
        <AccessibleText style={styles.iconText}>
          {isCredit ? '↓' : '↑'}
        </AccessibleText>
      </View>
      <View style={styles.details}>
        <AccessibleText style={styles.title}>{title}</AccessibleText>
        {reference ? (
          <AccessibleText style={styles.reference}>
            {reference}
          </AccessibleText>
        ) : null}
        <AccessibleText style={styles.date}>{date || 'Date unavailable'}</AccessibleText>
      </View>
      <AccessibleText
        style={[styles.amount, isCredit ? styles.credit : styles.debit]}
      >
        {formattedAmount}
      </AccessibleText>
    </View>
  );
};

export default TransactionRow;

const styles = StyleSheet.create({
  row: {
    minHeight: 49,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ECECEC',
  },
  icon: {
    width: 21,
    height: 21,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  creditIcon: {
    backgroundColor: '#DDEFEA',
  },
  debitIcon: {
    backgroundColor: '#E8E9ED',
  },
  iconText: {
    fontSize: 10,
    color: '#3D6572',
  },
  details: {
    flex: 1,
    paddingRight: 4,
  },
  title: {
    fontSize: 9,
    fontWeight: '600',
    color: '#222222',
  },
  reference: {
    marginTop: 1,
    fontSize: 8,
    color: '#6A737A',
  },
  date: {
    marginTop: 1,
    fontSize: 7,
    color: '#6A737A',
  },
  amount: {
    fontSize: 9,
    fontWeight: '600',
  },
  credit: {
    color: '#1B9B50',
  },
  debit: {
    color: '#D91D3B',
  },
});