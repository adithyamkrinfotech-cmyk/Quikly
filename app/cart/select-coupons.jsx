import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CouponOfferCard from '../../src/features/cart/components/CouponOfferCard';
import InvalidOfferModal from '../../src/features/cart/components/InvalidOfferModal';
import NoOffersIllustration from '../../src/features/cart/components/NoOffersIllustration';
import OfferNotApplicableModal from '../../src/features/cart/components/OfferNotApplicableModal';
import {
  AVAILABLE_COUPONS,
  useCart,
  validateCoupon,
} from '../../src/features/cart/hooks/useCart';
import { usePricing } from '../../src/features/cart/hooks/usePricing';

const SelectCouponsScreen = ({ navigation, route }) => {
  const { items, mode, appliedCoupon, applyCoupon, removeCoupon } = useCart();

  const pricing = usePricing(items, appliedCoupon, mode);

  const offers = Array.isArray(route?.params?.offers)
    ? route.params.offers
    : AVAILABLE_COUPONS;

  const [couponInput, setCouponInput] = useState('');
  const [invalidModalState, setInvalidModalState] = useState({
    visible: false,
    code: '',
    message: '',
  });
  const [notApplicableState, setNotApplicableState] = useState({
    visible: false,
    variant: 'min_order',
    minOrder: 699,
  });

  const handleValidationFailure = (check, code) => {
    if (check.reason === 'MIN_ORDER') {
      setNotApplicableState({
        visible: true,
        variant: 'min_order',
        minOrder: check.minOrder || 699,
      });
      return;
    }

    if (check.reason === 'INELIGIBLE') {
      setNotApplicableState({
        visible: true,
        variant: 'ineligible',
        minOrder: 699,
      });
      return;
    }

    setInvalidModalState({
      visible: true,
      code,
      message: check.message || '',
    });
  };

  const handleApplyCouponObject = coupon => {
    if (appliedCoupon?.id === coupon.id) {
      removeCoupon();
      return;
    }

    const check = validateCoupon(coupon, pricing.itemTotal, items);
    if (!check.isValid) {
      handleValidationFailure(check, coupon.code);
      return;
    }

    applyCoupon(coupon, { showConfirmation: true });
    navigation?.goBack?.();
  };

  const handleManualApply = () => {
    const normalized = couponInput.trim().toUpperCase();
    if (!normalized) {
      setInvalidModalState({
        visible: true,
        code: 'EMPTY',
        message: 'Please enter a coupon code or browse existing offers below.',
      });
      return;
    }

    const candidates = offers.filter(
      offer => offer.code.toUpperCase() === normalized,
    );

    if (candidates.length === 0) {
      setInvalidModalState({
        visible: true,
        code: normalized,
        message: '',
      });
      return;
    }

    // If multiple cards share a code (e.g. FEAST), pick the first eligible one.
    let lastFailure = null;
    for (const candidate of candidates) {
      const check = validateCoupon(candidate, pricing.itemTotal, items);
      if (check.isValid) {
        applyCoupon(candidate, { showConfirmation: true });
        navigation?.goBack?.();
        return;
      }
      lastFailure = check;
    }

    if (lastFailure) {
      handleValidationFailure(lastFailure, normalized);
    }
  };

  const closeInvalidModal = () => {
    setInvalidModalState(prev => ({ ...prev, visible: false }));
  };

  const closeNotApplicableModal = () => {
    setNotApplicableState(prev => ({ ...prev, visible: false }));
  };

  const handleNotApplicablePrimary = () => {
    const isMinOrder = notApplicableState.variant === 'min_order';
    closeNotApplicableModal();
    if (isMinOrder) {
      navigation?.goBack?.();
    }
  };

  const handleNotApplicableSecondary = () => {
    const isMinOrder = notApplicableState.variant === 'min_order';
    closeNotApplicableModal();
    if (!isMinOrder) {
      navigation?.goBack?.();
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FDEEE5" />

      <View style={styles.header}>
        <Pressable
          onPress={() => navigation?.goBack?.()}
          hitSlop={10}
          style={styles.backButton}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <View style={styles.backChevron} />
        </Pressable>
        <Text style={styles.headerTitle}>Select Coupons</Text>
      </View>

      {offers.length === 0 ? (
        <View style={styles.emptyContainer}>
          <NoOffersIllustration />
          <Text style={styles.emptyTitle}>No Offers Available</Text>
          <Text style={styles.emptySubtitle}>
            There are currently no offers available
          </Text>
          <Pressable
            onPress={() => navigation?.goBack?.()}
            style={({ pressed }) => [
              styles.backToCartButton,
              pressed && styles.buttonPressed,
            ]}
            accessibilityRole="button"
          >
            <Text style={styles.backToCartText}>Back to Cart</Text>
          </Pressable>
        </View>
      ) : (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.inputCard}>
            <TextInput
              value={couponInput}
              onChangeText={setCouponInput}
              placeholder="Enter coupon code"
              placeholderTextColor="#9A9A9A"
              autoCapitalize="characters"
              style={styles.codeInput}
              returnKeyType="done"
              onSubmitEditing={handleManualApply}
            />
            <Pressable
              onPress={handleManualApply}
              hitSlop={8}
              style={styles.applyAction}
              accessibilityRole="button"
            >
              <Text style={styles.applyText}>Apply</Text>
            </Pressable>
          </View>

          <Text style={styles.sectionTitle}>All Offers</Text>

          <View style={styles.offersList}>
            {offers.map(coupon => (
              <CouponOfferCard
                key={coupon.id}
                coupon={coupon}
                isApplied={appliedCoupon?.id === coupon.id}
                onPress={handleApplyCouponObject}
              />
            ))}
          </View>
        </ScrollView>
      )}

      <InvalidOfferModal
        visible={invalidModalState.visible}
        enteredCode={invalidModalState.code}
        customMessage={invalidModalState.message}
        onGoBack={closeInvalidModal}
        onClose={closeInvalidModal}
      />

      <OfferNotApplicableModal
        visible={notApplicableState.visible}
        variant={notApplicableState.variant}
        minOrder={notApplicableState.minOrder}
        onPrimaryPress={handleNotApplicablePrimary}
        onSecondaryPress={handleNotApplicableSecondary}
        onClose={closeNotApplicableModal}
      />
    </SafeAreaView>
  );
};

export default SelectCouponsScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FDEEE5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 14,
    backgroundColor: '#FDEEE5',
  },
  backButton: {
    width: 30,
    height: 30,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  backChevron: {
    width: 10,
    height: 10,
    borderLeftWidth: 1.8,
    borderBottomWidth: 1.8,
    borderColor: '#1F1F1F',
    transform: [{ rotate: '45deg' }],
    marginLeft: 2,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F1F1F',
    marginLeft: 4,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingBottom: 60,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1F1F1F',
    marginTop: 18,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 12.5,
    color: '#666666',
    marginTop: 6,
    textAlign: 'center',
  },
  backToCartButton: {
    marginTop: 20,
    backgroundColor: '#F05236',
    borderRadius: 8,
    paddingHorizontal: 28,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backToCartText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '600',
  },
  buttonPressed: {
    opacity: 0.88,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 28,
  },
  inputCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#F3EAE4',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  codeInput: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 13.5,
    color: '#1F1F1F',
    backgroundColor: '#FFFFFF',
  },
  applyAction: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  applyText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#F05236',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F1F1F',
    marginTop: 18,
    marginBottom: 12,
  },
  offersList: {
    gap: 12,
  },
});
