import React from 'react';
import { StyleSheet, View } from 'react-native';
import AccessibleText from '../../profile/components/AccessibleText';

function formatCurrencyValue(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return '₹—';
  }
  return `₹${value.toLocaleString('en-IN')}`;
}

const ReferralSteps = ({
  friendDiscount,
  referrerReward,
  minOrderAmount,
}) => {
  const friendAmountLabel = formatCurrencyValue(friendDiscount);
  const referrerAmountLabel = formatCurrencyValue(referrerReward);
  const minOrderSuffix =
    typeof minOrderAmount === 'number' &&
    Number.isFinite(minOrderAmount) &&
    minOrderAmount > 0
      ? ` (min. order ${formatCurrencyValue(minOrderAmount)})`
      : '';

  const steps = [
    "Share your code with friends who haven't used Qwikly",
    `They sign up and get ${friendAmountLabel} off their first order${minOrderSuffix}`,
    `You get ${referrerAmountLabel} in your wallet when their order is delivered`,
  ];

  return (
    <View style={styles.container}>
      <AccessibleText style={styles.sectionTitle}>How It Works</AccessibleText>
      <View style={styles.card}>
        {steps.map((text, index) => (
          <View
            key={text}
            style={[styles.stepRow, index === steps.length - 1 && styles.lastRow]}
          >
            <View style={styles.numberCircle}>
              <AccessibleText style={styles.numberText}>
                {index + 1}
              </AccessibleText>
            </View>
            <AccessibleText style={styles.stepText}>{text}</AccessibleText>
          </View>
        ))}
      </View>
    </View>
  );
};

export default ReferralSteps;

const styles = StyleSheet.create({
  container: {
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F242B',
    marginBottom: 8,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F1E8E2',
    paddingHorizontal: 14,
    paddingVertical: 4,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ECECEC',
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  numberCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FDE8E4',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  numberText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FF5846',
  },
  stepText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 17,
    color: '#30343A',
  },
});
