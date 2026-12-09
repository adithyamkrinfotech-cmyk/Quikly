import React, { useEffect, useState } from 'react';
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BuySummary from '../../src/features/cart/components/BuySummary';
import CartItemRow from '../../src/features/cart/components/CartItemRow';
import CouponAppliedModal from '../../src/features/cart/components/CouponAppliedModal';
import CouponRow from '../../src/features/cart/components/CouponRow';
import CustomizeItemSheet from '../../src/features/cart/components/CustomizeItemSheet';
import EmptyCart from '../../src/features/cart/components/EmptyCart';
import EmptyCartConfirmModal from '../../src/features/cart/components/EmptyCartConfirmModal';
import InstructionsInput from '../../src/features/cart/components/InstructionsInput';
import ModeSwitch from '../../src/features/cart/components/ModeSwitch';
import PaymentFailureModal from '../../src/features/cart/components/PaymentFailureModal';
import UnavailableItemsNotice from '../../src/features/cart/components/UnavailableItemsNotice';
import {
  AVAILABLE_COUPONS,
  useCart,
} from '../../src/features/cart/hooks/useCart';
import {
  calculatePricing,
  usePricing,
} from '../../src/features/cart/hooks/usePricing';
import { validateCart } from '../../src/features/cart/utils/validateCart';
import AddressCard from '../../src/features/location/components/AddressCard';
import { useAddresses } from '../../src/features/location/hooks/useAddresses';

function navigateTo(navigation, candidates, params) {
  if (!navigation?.navigate) {
    return false;
  }
  const routeNames = navigation.getState?.()?.routeNames || [];
  const matched = candidates.find(name => routeNames.includes(name));
  if (routeNames.length > 0 && !matched) {
    return false;
  }
  navigation.navigate(matched || candidates[0], params);
  return true;
}

function StorePinIcon() {
  return (
    <View style={styles.storePinBadge}>
      <View style={styles.storeOutlinePinBody}>
        <View style={styles.storeOutlinePinInner} />
      </View>
    </View>
  );
}

const CartScreen = ({
  navigation,
  route,
  onNavigateSelectAddress,
  onNavigateAddAddress,
  onProceedToPayment,
  onRetryPayment,
}) => {
  const {
    items,
    mode,
    pickupStores,
    selectedPickupStore,
    orderInstructions,
    deliveryInstructions,
    appliedCoupon,
    pendingAppliedCoupon,
    incrementItem,
    decrementItem,
    updateItemCustomisation,
    removeUnavailableItems,
    setMode,
    selectPickupStore,
    setOrderInstructions,
    setDeliveryInstructions,
    applyCoupon,
    clearPendingAppliedCoupon,
    removeCoupon,
  } = useCart();

  const { addresses, selectedAddress } = useAddresses();

  const [pendingEmptyItemId, setPendingEmptyItemId] = useState(null);
  const [paymentFailureVisible, setPaymentFailureVisible] = useState(
    Boolean(route?.params?.paymentFailed),
  );
  const [customizingItem, setCustomizingItem] = useState(null);
  const [storeModalVisible, setStoreModalVisible] = useState(false);

  const unavailableCount = items.filter(item => item.available === false).length;
  const eligibleItems = items.filter(item => item.available !== false);
  const eligibleCount = eligibleItems.length;
  const [unavailableModalDismissed, setUnavailableModalDismissed] =
    useState(false);

  useEffect(() => {
    if (unavailableCount > 0) {
      setUnavailableModalDismissed(false);
    }
  }, [unavailableCount]);

  useEffect(() => {
    if (route?.params?.paymentFailed) {
      setPaymentFailureVisible(true);
    }
  }, [route?.params?.paymentFailed]);

  const pricing = usePricing(items, appliedCoupon, mode);

  const isDelivery = mode === 'delivery';
  const isPickup = mode === 'pickup';
  const hasSelectedAddress = isDelivery && Boolean(selectedAddress);

  const openSelectAddress = () => {
    if (onNavigateSelectAddress) {
      onNavigateSelectAddress();
      return;
    }
    navigateTo(navigation, [
      'SelectAddress',
      'cart/select-address',
      'select-address',
    ]);
  };

  const openAddAddress = () => {
    if (onNavigateAddAddress) {
      onNavigateAddAddress();
      return;
    }
    navigateTo(navigation, [
      'AddressForm',
      '(location)/address-form',
      'address-form',
    ]);
  };

  const openSelectCoupons = () => {
    navigateTo(navigation, [
      'SelectCoupons',
      'cart/select-coupons',
      'select-coupons',
    ]);
  };

  const handleAddressAction = () => {
    if (hasSelectedAddress || addresses.length > 0) {
      openSelectAddress();
    } else {
      openAddAddress();
    }
  };

  const handleDecreaseItem = item => {
    if (items.length === 1 && item.quantity === 1) {
      setPendingEmptyItemId(item.id);
      return;
    }
    decrementItem(item.id);
  };

  const handleConfirmEmptyCart = () => {
    if (pendingEmptyItemId) {
      decrementItem(pendingEmptyItemId);
    }
    setPendingEmptyItemId(null);
  };

  const handlePayPress = () => {
    const validation = validateCart({
      items,
      selectedAddress,
      mode,
    });

    if (!validation.isValid) {
      if (validation.reason === 'UNAVAILABLE_ITEMS') {
        setUnavailableModalDismissed(false);
        return;
      }
      if (validation.reason === 'MISSING_ADDRESS') {
        Alert.alert('Delivery Address Needed', validation.message, [
          { text: 'Cancel', style: 'cancel' },
          {
            text: addresses.length > 0 ? 'Select Address' : 'Add Address',
            onPress: handleAddressAction,
          },
        ]);
        return;
      }
      Alert.alert('Cannot Proceed', validation.message);
      return;
    }

    if (onProceedToPayment) {
      onProceedToPayment({
        items,
        pricing,
        selectedAddress,
        selectedPickupStore,
        mode,
      });
      return;
    }

    const navigated = navigateTo(
      navigation,
      ['PaymentOptions', 'payment/options', 'payment-options'],
      { amount: pricing.totalCost },
    );
    if (!navigated) {
      setPaymentFailureVisible(true);
    }
  };

  const handleRetryPayment = () => {
    setPaymentFailureVisible(false);
    if (onRetryPayment) {
      onRetryPayment({
        items,
        pricing,
        selectedAddress,
        selectedPickupStore,
        mode,
      });
      return;
    }
    navigateTo(
      navigation,
      ['PaymentOptions', 'payment/options', 'payment-options'],
      { amount: pricing.totalCost },
    );
  };

  const handleSelectDifferentItems = () => {
    setUnavailableModalDismissed(true);
    navigateTo(navigation, [
      'Restaurant',
      'restaurant/[id]',
      'Home',
      '(tabs)/home',
    ]);
  };

  const handleExploreRestaurants = () => {
    navigateTo(navigation, [
      'Home',
      '(tabs)/home',
      'Restaurant',
      'restaurant/[id]',
    ]);
  };

  const handleProceedFromUnavailable = () => {
    const eligiblePricing = calculatePricing({
      items: eligibleItems,
      appliedCoupon,
      mode,
    });

    removeUnavailableItems();
    setUnavailableModalDismissed(true);

    if (onProceedToPayment) {
      onProceedToPayment({
        items: eligibleItems,
        pricing: eligiblePricing,
        selectedAddress,
        selectedPickupStore,
        mode,
      });
      return;
    }

    navigateTo(
      navigation,
      ['PaymentOptions', 'payment/options', 'payment-options'],
      { amount: eligiblePricing.totalCost },
    );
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
        <Text style={styles.headerTitle}>Cart</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          items.length === 0 && styles.emptyScrollContent,
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {items.length > 0 ? (
          <View style={styles.locationCard}>
            <ModeSwitch
              mode={mode}
              onChangeMode={setMode}
              hasSelectedAddress={hasSelectedAddress}
              onPressAddressAction={handleAddressAction}
              onPressChangeStore={() => setStoreModalVisible(true)}
              insideCard
            />

            {hasSelectedAddress ? (
              <>
                <View style={styles.locationDivider} />
                <AddressCard
                  address={selectedAddress}
                  onPress={openSelectAddress}
                  embedded
                  pinVariant="light"
                />
              </>
            ) : null}

            {isPickup && selectedPickupStore ? (
              <>
                <View style={styles.locationDivider} />
                <Pressable
                  onPress={() => setStoreModalVisible(true)}
                  style={styles.storeRow}
                  accessibilityRole="button"
                  accessibilityLabel={`Pickup store ${selectedPickupStore.name}`}
                >
                  <StorePinIcon />
                  <View style={styles.storeContent}>
                    <Text style={styles.storeName}>
                      {selectedPickupStore.name}
                    </Text>
                    <Text style={styles.storeAddress} numberOfLines={2}>
                      {selectedPickupStore.address}
                    </Text>
                  </View>
                </Pressable>
              </>
            ) : null}
          </View>
        ) : null}

        {items.length === 0 ? (
          <EmptyCart onBrowseMenu={handleExploreRestaurants} />
        ) : (
          <>
            <View style={styles.itemsCard}>
              {items.map((item, index) => (
                <CartItemRow
                  key={item.id}
                  item={item}
                  onIncrease={() => incrementItem(item.id)}
                  onDecrease={() => handleDecreaseItem(item)}
                  onPressCustomize={selected => setCustomizingItem(selected)}
                  showDivider={index < items.length - 1}
                />
              ))}

              <View style={styles.instructionsDivider} />

              <InstructionsInput
                mode={mode}
                orderInstructions={orderInstructions}
                deliveryInstructions={deliveryInstructions}
                onSaveOrderInstructions={setOrderInstructions}
                onSaveDeliveryInstructions={setDeliveryInstructions}
              />
            </View>

            <CouponRow
              appliedCoupon={appliedCoupon}
              availableCoupons={AVAILABLE_COUPONS}
              itemTotal={pricing.itemTotal}
              onApplyCoupon={applyCoupon}
              onRemoveCoupon={removeCoupon}
              onPressViewAll={openSelectCoupons}
            />

            <BuySummary
              itemTotal={pricing.itemTotal}
              discount={pricing.discount}
              deliveryCharge={pricing.deliveryCharge}
              packagingCharge={pricing.packagingCharge}
              taxes={pricing.taxes}
              totalCost={pricing.totalCost}
            />
          </>
        )}
      </ScrollView>

      {items.length > 0 ? (
        <View style={styles.footer}>
          <Pressable
            onPress={handlePayPress}
            style={({ pressed }) => [
              styles.payButton,
              pressed && styles.payButtonPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel={`Pay rupees ${pricing.totalCost}`}
          >
            <Text style={styles.payButtonText}>Pay | ₹ {pricing.totalCost}</Text>
          </Pressable>
        </View>
      ) : null}

      <Modal
        visible={storeModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setStoreModalVisible(false)}
      >
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setStoreModalVisible(false)}
        >
          <View style={styles.storeModalCard}>
            <Text style={styles.storeModalTitle}>Select Pickup Store</Text>
            {pickupStores.map(store => {
              const active = store.id === selectedPickupStore?.id;
              return (
                <Pressable
                  key={store.id}
                  onPress={() => {
                    selectPickupStore(store.id);
                    setStoreModalVisible(false);
                  }}
                  style={[
                    styles.storeOption,
                    active && styles.storeOptionActive,
                  ]}
                >
                  <View style={styles.storeOptionInfo}>
                    <Text
                      style={[
                        styles.storeOptionName,
                        active && styles.storeOptionNameActive,
                      ]}
                    >
                      {store.name}
                    </Text>
                    <Text style={styles.storeOptionAddr}>{store.address}</Text>
                  </View>
                  {active ? <Text style={styles.storeCheck}>✓</Text> : null}
                </Pressable>
              );
            })}
          </View>
        </Pressable>
      </Modal>

      <EmptyCartConfirmModal
        visible={pendingEmptyItemId !== null}
        onConfirm={handleConfirmEmptyCart}
        onCancel={() => setPendingEmptyItemId(null)}
      />

      <PaymentFailureModal
        visible={paymentFailureVisible}
        onTryAgain={handleRetryPayment}
        onClose={() => setPaymentFailureVisible(false)}
      />

      <CustomizeItemSheet
        visible={customizingItem !== null}
        item={customizingItem}
        onClose={() => setCustomizingItem(null)}
        onAddItem={updateItemCustomisation}
      />

      <CouponAppliedModal
        visible={Boolean(pendingAppliedCoupon)}
        couponCode={pendingAppliedCoupon?.code}
        onConfirm={clearPendingAppliedCoupon}
        onClose={clearPendingAppliedCoupon}
      />

      <UnavailableItemsNotice
        visible={unavailableCount > 0 && !unavailableModalDismissed}
        unavailableCount={unavailableCount}
        eligibleCount={eligibleCount}
        onProceedToPayment={handleProceedFromUnavailable}
        onSelectDifferentItems={handleSelectDifferentItems}
        onExploreRestaurants={handleExploreRestaurants}
        onRemoveUnavailable={removeUnavailableItems}
        onClose={() => setUnavailableModalDismissed(true)}
      />
    </SafeAreaView>
  );
};

export default CartScreen;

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
    paddingBottom: 12,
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 24,
  },
  emptyScrollContent: {
    flexGrow: 1,
    paddingHorizontal: 0,
  },
  locationCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F3EAE4',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  locationDivider: {
    height: 1,
    backgroundColor: '#F3F3F3',
    marginHorizontal: 14,
  },
  storeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  storePinBadge: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#F1F1F3',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  storeOutlinePinBody: {
    width: 15,
    height: 15,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 1,
    borderWidth: 1.5,
    borderColor: '#2B2B2B',
    transform: [{ rotate: '45deg' }],
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -2,
  },
  storeOutlinePinInner: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    borderWidth: 1.3,
    borderColor: '#2B2B2B',
  },
  storeContent: {
    flex: 1,
  },
  storeName: {
    fontSize: 15,
    fontWeight: '500',
    color: '#1F1F1F',
    marginBottom: 4,
  },
  storeAddress: {
    fontSize: 12.5,
    lineHeight: 17.5,
    color: '#757575',
  },
  itemsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#F3EAE4',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  instructionsDivider: {
    height: 1,
    backgroundColor: '#F2ECE7',
  },
  footer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 14,
    borderTopWidth: 1,
    borderTopColor: '#F2E7DF',
  },
  payButton: {
    backgroundColor: '#F05236',
    borderRadius: 10,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  payButtonPressed: {
    opacity: 0.9,
  },
  payButtonText: {
    color: '#FFFFFF',
    fontSize: 15.5,
    fontWeight: '700',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.38)',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  storeModalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
  },
  storeModalTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F1F1F',
    marginBottom: 12,
  },
  storeOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#EFE7E2',
  },
  storeOptionActive: {
    borderColor: '#F05236',
    backgroundColor: '#FFF7F5',
  },
  storeOptionInfo: {
    flex: 1,
    paddingRight: 10,
  },
  storeOptionName: {
    fontSize: 14.5,
    fontWeight: '600',
    color: '#1F1F1F',
  },
  storeOptionNameActive: {
    color: '#F05236',
  },
  storeOptionAddr: {
    fontSize: 12,
    color: '#666666',
    marginTop: 2,
  },
  storeCheck: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F05236',
  },
});
