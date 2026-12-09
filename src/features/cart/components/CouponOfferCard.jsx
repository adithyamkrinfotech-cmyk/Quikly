import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const DASH_COUNT = 34;

const CouponOfferCard = ({ coupon, isApplied = false, onPress }) => {
  return (
    <Pressable
      onPress={() => onPress?.(coupon)}
      style={({ pressed }) => [
        styles.card,
        isApplied && styles.cardApplied,
        pressed && styles.cardPressed,
      ]}
      accessibilityRole="button"
      accessibilityLabel={`Apply coupon ${coupon.code}, ${coupon.title}`}
    >
      <View style={styles.topBody}>
        <View style={styles.leftColumn}>
          <Text style={styles.title}>{coupon.title}</Text>

          <View style={styles.codeBadge}>
            <Text style={styles.codeText}>{coupon.code}</Text>
          </View>

          <Text style={styles.description}>{coupon.description}</Text>
        </View>

        <View style={styles.verticalDivider} />

        <View style={styles.rightColumn}>
          <Text style={styles.discountValue}>{coupon.displayValue}</Text>
          <Text style={styles.discountSub}>{coupon.displaySub}</Text>
        </View>
      </View>

      <View style={styles.perforatedRow} pointerEvents="none">
        {Array.from({ length: DASH_COUNT }).map((_, index) => (
          <View key={index} style={styles.perforatedNotch} />
        ))}
      </View>

      <View style={styles.validityStrip}>
        <Text style={styles.validityText}>{coupon.validityText}</Text>
        {isApplied ? <Text style={styles.appliedTag}>Applied</Text> : null}
      </View>
    </Pressable>
  );
};

export default CouponOfferCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F3EAE4',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  cardApplied: {
    borderColor: '#F05236',
    borderWidth: 1.5,
  },
  cardPressed: {
    opacity: 0.92,
  },
  topBody: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 14,
  },
  leftColumn: {
    flex: 1,
    alignItems: 'flex-start',
  },
  title: {
    fontSize: 15.5,
    fontWeight: '600',
    color: '#1F1F1F',
    marginBottom: 8,
  },
  codeBadge: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#F05236',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 4,
    backgroundColor: '#FFFFFF',
    marginBottom: 10,
  },
  codeText: {
    fontSize: 11.5,
    fontWeight: '500',
    color: '#1F242D',
    letterSpacing: 0.3,
  },
  description: {
    fontSize: 11.5,
    lineHeight: 16.5,
    color: '#6B7280',
  },
  verticalDivider: {
    width: 1,
    alignSelf: 'stretch',
    backgroundColor: '#EAECEF',
    marginHorizontal: 14,
    marginVertical: 2,
  },
  rightColumn: {
    width: 82,
    alignItems: 'center',
    justifyContent: 'center',
  },
  discountValue: {
    fontSize: 21,
    fontWeight: '700',
    color: '#1F242D',
    textAlign: 'center',
  },
  discountSub: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
    textAlign: 'center',
  },
  perforatedRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#F05236',
    height: 4,
    overflow: 'hidden',
    paddingHorizontal: 2,
  },
  perforatedNotch: {
    width: 5,
    height: 3.5,
    backgroundColor: '#FFFFFF',
  },
  validityStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F05236',
    paddingHorizontal: 14,
    paddingTop: 6,
    paddingBottom: 10,
  },
  validityText: {
    fontSize: 12,
    fontWeight: '400',
    color: '#FFFFFF',
  },
  appliedTag: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
    backgroundColor: 'rgba(255,255,255,0.22)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
});
