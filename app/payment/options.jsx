import React from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCart } from '../../src/features/cart/hooks/useCart';
import { usePricing } from '../../src/features/cart/hooks/usePricing';
import PaymentMethodList from '../../src/features/payment/components/PaymentMethodList';
import WalletOption from '../../src/features/payment/components/WalletOption';
import { usePayment } from '../../src/features/payment/hooks/usePayment';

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

const PaymentOptionsScreen = ({
  navigation,
  route,
  onNavigateAddCard,
  onConfirmPayment,
}) => {
  const { items, appliedCoupon, mode } = useCart();
  const pricing = usePricing(items, appliedCoupon, mode);

  const orderAmount = route?.params?.amount ?? pricing.totalCost;

  const {
    walletBalance,
    useWallet,
    walletDeduction,
    payableAmount,
    cards,
    selectedCardId,
    selectedOtherId,
    moreOptions,
    toggleWallet,
    selectCard,
    selectOtherOption,
  } = usePayment(orderAmount);

  const handleAddCard = () => {
    if (onNavigateAddCard) {
      onNavigateAddCard();
      return;
    }
    navigateTo(navigation, ['AddCard', 'payment/add-card', 'add-card']);
  };

  const handleSelectOtherOption = option => {
    selectOtherOption(option.id);
    Alert.alert(
      option.title,
      `${option.title} is currently unavailable and coming soon. Please select a saved card or use Qwikly Wallet.`,
    );
  };

  const handlePay = () => {
    if (selectedOtherId) {
      const selectedOption = moreOptions.find(o => o.id === selectedOtherId);
      Alert.alert(
        'Provider Unavailable',
        `${selectedOption?.title || 'This payment option'} is coming soon. Please select a Credit or Debit Card to proceed.`,
      );
      return;
    }

    if (payableAmount > 0 && !selectedCardId) {
      Alert.alert(
        'Select Payment Method',
        'Please select a saved card or add a new card to proceed.',
      );
      return;
    }

    const selectedCard = cards.find(c => c.id === selectedCardId) || null;
    const payload = {
      orderAmount,
      walletUsed: walletDeduction,
      payableAmount,
      selectedCardId,
      selectedCardLabel: selectedCard
        ? `${selectedCard.bankName} ${selectedCard.maskedNumber}`
        : useWallet
        ? 'Qwikly Wallet'
        : null,
    };

    if (onConfirmPayment) {
      onConfirmPayment(payload);
      return;
    }

    navigateTo(
      navigation,
      ['PaymentGateway', 'payment/gateway', 'gateway'],
      payload,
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
        <Text style={styles.headerTitle}>Payment Options</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <WalletOption
          balance={walletBalance}
          enabled={useWallet}
          onToggle={toggleWallet}
        />

        <PaymentMethodList
          cards={cards}
          selectedCardId={selectedCardId}
          onSelectCard={selectCard}
          onPressAddCard={handleAddCard}
          moreOptions={moreOptions}
          selectedOtherId={selectedOtherId}
          onSelectOtherOption={handleSelectOtherOption}
        />
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          onPress={handlePay}
          style={({ pressed }) => [
            styles.payButton,
            pressed && styles.payButtonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel={`Pay rupees ${payableAmount}`}
        >
          <Text style={styles.payButtonText}>Pay | ₹ {payableAmount}</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default PaymentOptionsScreen;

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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 24,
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
});
