import React, { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

function CouponBadgeIcon() {
  return (
    <View style={styles.badge}>
      <Text style={styles.badgeText}>%</Text>
    </View>
  );
}

const CouponRow = ({
  appliedCoupon,
  availableCoupons = [],
  itemTotal = 0,
  onApplyCoupon,
  onRemoveCoupon,
  onPressViewAll,
}) => {
  const [modalVisible, setModalVisible] = useState(false);

  const hasApplied = Boolean(appliedCoupon?.code);

  const handleViewAllPress = () => {
    if (onPressViewAll) {
      onPressViewAll();
      return;
    }
    setModalVisible(true);
  };

  return (
    <>
      <View style={styles.card}>
        <View style={styles.topRow}>
          <Pressable
            onPress={handleViewAllPress}
            style={styles.left}
            accessibilityRole="button"
          >
            <CouponBadgeIcon />
            <Text style={styles.title}>Coupons</Text>
          </Pressable>

          {hasApplied ? (
            <Pressable
              onPress={() => onRemoveCoupon?.()}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Remove applied coupon"
            >
              <Text style={styles.viewAll}>Remove</Text>
            </Pressable>
          ) : (
            <Pressable
              onPress={handleViewAllPress}
              hitSlop={8}
              accessibilityRole="button"
            >
              <Text style={styles.viewAll}>View all</Text>
            </Pressable>
          )}
        </View>

        {hasApplied ? (
          <Pressable
            onPress={handleViewAllPress}
            style={styles.appliedFooter}
            accessibilityRole="button"
          >
            <Text style={styles.appliedText}>{appliedCoupon.code} applied</Text>
          </Pressable>
        ) : null}
      </View>

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.sheet}>
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>Available Coupons</Text>
              <Pressable onPress={() => setModalVisible(false)} hitSlop={8}>
                <Text style={styles.closeText}>Close</Text>
              </Pressable>
            </View>

            {availableCoupons.map(coupon => {
              const isApplied = appliedCoupon?.code === coupon.code;
              const isEligible = itemTotal >= coupon.minOrder;

              return (
                <View key={coupon.code} style={styles.couponItem}>
                  <View style={styles.couponInfo}>
                    <Text style={styles.couponCode}>{coupon.code}</Text>
                    <Text style={styles.couponTitle}>{coupon.title}</Text>
                    <Text style={styles.couponDesc}>{coupon.description}</Text>
                  </View>

                  {isApplied ? (
                    <Pressable
                      onPress={() => {
                        onRemoveCoupon?.();
                        setModalVisible(false);
                      }}
                      style={styles.removeBtn}
                    >
                      <Text style={styles.removeBtnText}>Remove</Text>
                    </Pressable>
                  ) : (
                    <Pressable
                      disabled={!isEligible}
                      onPress={() => {
                        onApplyCoupon?.(coupon);
                        setModalVisible(false);
                      }}
                      style={[
                        styles.applyBtn,
                        !isEligible && styles.applyBtnDisabled,
                      ]}
                    >
                      <Text
                        style={[
                          styles.applyBtnText,
                          !isEligible && styles.applyBtnTextDisabled,
                        ]}
                      >
                        Apply
                      </Text>
                    </Pressable>
                  )}
                </View>
              );
            })}
          </View>
        </View>
      </Modal>
    </>
  );
};

export default CouponRow;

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
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  appliedFooter: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F3ECE7',
  },
  appliedText: {
    fontSize: 12.5,
    fontWeight: '500',
    color: '#F05236',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  badge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: '#2B2B2B',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#2B2B2B',
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F1F1F',
  },
  viewAll: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#F05236',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.38)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    padding: 18,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sheetTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F1F1F',
  },
  closeText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#777777',
  },
  couponItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#EFE7E2',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  couponInfo: {
    flex: 1,
    paddingRight: 12,
  },
  couponCode: {
    fontSize: 13,
    fontWeight: '700',
    color: '#F05236',
    letterSpacing: 0.5,
  },
  couponTitle: {
    fontSize: 14.5,
    fontWeight: '600',
    color: '#1F1F1F',
    marginTop: 2,
  },
  couponDesc: {
    fontSize: 12,
    color: '#666666',
    marginTop: 2,
  },
  applyBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#F05236',
  },
  applyBtnDisabled: {
    backgroundColor: '#E5E5E5',
  },
  applyBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  applyBtnTextDisabled: {
    color: '#999999',
  },
  removeBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#F05236',
  },
  removeBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#F05236',
  },
});
