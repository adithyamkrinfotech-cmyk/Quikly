import { useNavigation } from '@react-navigation/native';
import React, { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen } from '../../src/components/layout/Screen';
import { AppIcon } from '../../src/components/ui/Badge';
import { ROUTES } from '../../src/constants/routes';
import { CouponCard } from '../../src/features/offers/components/CouponCard';
import { TermsModal } from '../../src/features/offers/components/TermsModal';
import { useCoupons } from '../../src/features/offers/hooks/useCoupons';
import { colors } from '../../src/theme/colors';
import { spacing } from '../../src/theme/spacing';

export default function OffersScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { coupons } = useCoupons();
  const [selectedCoupon, setSelectedCoupon] = useState(null);

  const handleBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate(ROUTES.HOME);
    }
  }, [navigation]);

  return (
    <Screen
      backgroundColor={colors.peachBg}
      statusBarColor={colors.peachBg}
      barStyle="dark-content"
      edges={['top', 'bottom']}
    >
      <View style={styles.root}>
        <View style={styles.header}>
          <Pressable
            onPress={handleBack}
            style={styles.backButton}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            hitSlop={8}
          >
            <AppIcon name="chevronLeft" size={20} color={colors.textCharcoal} />
          </Pressable>
          <Text style={styles.headerTitle}>Offers</Text>
        </View>
        <Text style={styles.sectionTitle}>All Offers</Text>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.couponList,
            { paddingBottom: Math.max(insets.bottom, spacing.md) },
          ]}
        >
          {coupons.map(coupon => (
            <CouponCard
              key={coupon.id}
              coupon={coupon}
              onPress={setSelectedCoupon}
            />
          ))}
        </ScrollView>
        <TermsModal
          visible={Boolean(selectedCoupon)}
          coupon={selectedCoupon}
          onClose={() => setSelectedCoupon(null)}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.peachBg,
  },
  header: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
  },
  backButton: {
    width: 22,
    height: 32,
    alignItems: 'flex-start',
    justifyContent: 'center',
    marginRight: 4,
  },
  headerTitle: {
    color: colors.textCharcoal,
    fontSize: 13,
    fontWeight: '600',
  },
  sectionTitle: {
    color: colors.textCharcoal,
    fontSize: 13,
    fontWeight: '600',
    marginHorizontal: spacing.md,
    marginTop: spacing.lg,
    marginBottom: spacing.md,
  },
  couponList: {
    paddingHorizontal: spacing.md,
  },
});
