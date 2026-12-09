import React from 'react';
import { StyleSheet, View } from 'react-native';
import AccessibleText from '../../profile/components/AccessibleText';

function formatAmount(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return '₹—';
  }
  return `₹${value.toLocaleString('en-IN')}`;
}

const BalanceCard = ({
  totalBalance,
  cashBalance,
  promoCredits,
  compact = false,
}) => (
  <View style={[styles.card, compact && styles.compactCard]}>
    <AccessibleText style={styles.heading}>
      {compact ? 'Qwikly Wallet' : 'Total balance'}
    </AccessibleText>
    <AccessibleText style={styles.total}>
      {formatAmount(totalBalance)}
    </AccessibleText>
    {compact ? (
      <>
        <View style={styles.compactDetails}>
          <AccessibleText style={styles.detailText}>
            Cash {formatAmount(cashBalance)}
          </AccessibleText>
          <AccessibleText style={styles.detailText}>
            Promo credits {formatAmount(promoCredits)}
          </AccessibleText>
        </View>
        <View style={styles.unavailableBadge}>
          <AccessibleText style={styles.badgeText}>
            Wallet service unavailable
          </AccessibleText>
        </View>
      </>
    ) : (
      <>
        <View style={styles.balances}>
          <View style={styles.balanceCell}>
            <AccessibleText style={styles.balanceLabel}>
              Cash balance
            </AccessibleText>
            <AccessibleText style={styles.balanceAmount}>
              {formatAmount(cashBalance)}
            </AccessibleText>
          </View>
          <View style={styles.balanceCell}>
            <AccessibleText style={styles.balanceLabel}>
              Promo credits
            </AccessibleText>
            <AccessibleText style={styles.balanceAmount}>
              {formatAmount(promoCredits)}
            </AccessibleText>
          </View>
        </View>
        <AccessibleText style={styles.ruleText}>
          Promo credit usage follows wallet service rules.
        </AccessibleText>
      </>
    )}
  </View>
);

export default BalanceCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FF5846',
    borderRadius: 9,
    padding: 10,
  },
  compactCard: {
    minHeight: 92,
  },
  heading: {
    fontSize: 10,
    color: '#FFFFFF',
  },
  total: {
    marginTop: 4,
    fontSize: 23,
    lineHeight: 29,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  compactDetails: {
    marginTop: 9,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailText: {
    fontSize: 8,
    color: '#FFFFFF',
  },
  unavailableBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 9,
    backgroundColor: '#FFFFFF',
  },
  badgeText: {
    fontSize: 7,
    color: '#303030',
  },
  balances: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  balanceCell: {
    flex: 1,
    minHeight: 43,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
  },
  balanceLabel: {
    fontSize: 8,
    color: '#56616A',
  },
  balanceAmount: {
    marginTop: 2,
    fontSize: 12,
    lineHeight: 15,
    fontWeight: '700',
    color: '#1F2933',
  },
  ruleText: {
    marginTop: 8,
    fontSize: 8,
    color: '#FFFFFF',
  },
});