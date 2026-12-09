import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../../../theme/colors';
import { radii } from '../../../theme/spacing';

export function CouponCard({ coupon, onPress }) {
  return (
    <Pressable
      onPress={() => onPress?.(coupon)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel={`${coupon.title}, code ${coupon.code}, ${coupon.discount} ${coupon.discountLabel}`}
    >
      <View style={styles.offerBody}>
        <View style={styles.offerDetails}>
          <Text style={styles.title}>{coupon.title}</Text>
          <View style={styles.code}>
            <Text style={styles.codeText}>{coupon.code}</Text>
          </View>
          <Text style={styles.description}>{coupon.description}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.discount}>
          <Text style={styles.discountValue}>{coupon.discount}</Text>
          <Text style={styles.discountLabel}>{coupon.discountLabel}</Text>
        </View>
      </View>
      <View style={styles.expiryStrip}>
        <Text style={styles.expiryText}>{coupon.validUntil}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: '#D5DCE5',
    backgroundColor: colors.white,
    marginBottom: 14,
  },
  pressed: {
    opacity: 0.92,
  },
  offerBody: {
    minHeight: 140,
    flexDirection: 'row',
    alignItems: 'stretch',
    paddingLeft: 14,
    paddingRight: 8,
    paddingTop: 16,
    paddingBottom: 12,
  },
  offerDetails: {
    flex: 1,
    justifyContent: 'flex-start',
    paddingRight: 12,
  },
  title: {
    color: colors.textCharcoal,
    fontSize: 13,
    fontWeight: '600',
  },
  code: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderStyle: 'dotted',
    borderColor: colors.authCoral,
    borderRadius: 5,
    marginTop: 8,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  codeText: {
    color: colors.textCharcoal,
    fontSize: 11,
  },
  description: {
    color: colors.textSecondary,
    fontSize: 10,
    lineHeight: 14,
    marginTop: 16,
  },
  divider: {
    width: 1,
    backgroundColor: '#E1E4E8',
    marginVertical: 4,
  },
  discount: {
    width: 96,
    alignItems: 'center',
    justifyContent: 'center',
  },
  discountValue: {
    color: colors.textCharcoal,
    fontSize: 27,
    lineHeight: 32,
    fontWeight: '700',
  },
  discountLabel: {
    color: colors.textSecondary,
    fontSize: 11,
    marginTop: 2,
  },
  expiryStrip: {
    minHeight: 39,
    justifyContent: 'center',
    paddingHorizontal: 14,
    backgroundColor: colors.authCoral,
    borderTopWidth: 1,
    borderColor: colors.white,
    borderStyle: 'dashed',
  },
  expiryText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: '500',
  },
});

export default CouponCard;
