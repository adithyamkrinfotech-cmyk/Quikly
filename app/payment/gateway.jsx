import React, { useEffect, useRef } from 'react';
import {
  BackHandler,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AwaitingPaymentConfirmation from '../../src/features/payment/components/AwaitingPaymentConfirmation';

const PaymentGatewayScreen = ({ navigation, route }) => {
  const params = route?.params || {};
  const paymentStatus = params.paymentStatus;
  const transactionId = params.transactionId;
  const isPending =
    paymentStatus === 'pending' &&
    typeof transactionId === 'string' &&
    transactionId.length > 0;
  const hasConfirmedOrder =
    params.orderConfirmed === true &&
    typeof params.orderId === 'string' &&
    params.orderId.length > 0;
  const hasFailedPayment =
    paymentStatus === 'failed' || paymentStatus === 'cancelled';
  const allowLeaving = useRef(false);
  const finalStatusHandled = useRef(false);

  useEffect(() => {
    if (!isPending) {
      return undefined;
    }

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true,
    );
    const removeListener = navigation?.addListener?.('beforeRemove', event => {
      if (!allowLeaving.current) {
        event.preventDefault();
      }
    });

    return () => {
      backHandler.remove();
      removeListener?.();
    };
  }, [isPending, navigation]);

  useEffect(() => {
    if (finalStatusHandled.current) {
      return;
    }

    if (hasConfirmedOrder) {
      finalStatusHandled.current = true;
      allowLeaving.current = true;
      navigation?.replace?.('PaymentResult', {
        orderConfirmed: true,
        orderId: params.orderId,
        orderDetails: params.orderDetails,
        transactionId,
      });
      return;
    }

    if (hasFailedPayment) {
      finalStatusHandled.current = true;
      allowLeaving.current = true;
      const failureParams = {
        paymentFailed: true,
        paymentStatus,
        transactionId,
      };

      if (navigation?.popTo) {
        navigation.popTo('Cart', failureParams);
      } else {
        navigation?.navigate?.('Cart', failureParams);
      }
    }
  }, [
    hasConfirmedOrder,
    hasFailedPayment,
    navigation,
    params.orderDetails,
    params.orderId,
    paymentStatus,
    transactionId,
  ]);

  if (isPending) {
    return <AwaitingPaymentConfirmation />;
  }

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

      <View style={styles.content}>
        <Text style={styles.placeholderText}>Payment Gateway Screen</Text>
      </View>
    </SafeAreaView>
  );
};

export default PaymentGatewayScreen;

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
  content: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 22,
    paddingHorizontal: 20,
  },
  placeholderText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1F1F1F',
    textAlign: 'center',
  },
});
