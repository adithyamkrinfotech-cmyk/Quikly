import React from 'react';
import {
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const PaymentResultScreen = ({ navigation, route }) => {
  const isConfirmed =
    route?.params?.orderConfirmed === true &&
    typeof route?.params?.orderId === 'string';

  if (!isConfirmed) {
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
      </SafeAreaView>
    );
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
        <View style={styles.successCircle}>
          <Text style={styles.checkmark}>✓</Text>
        </View>
        <Text style={styles.title}>Order Places Successfully</Text>
        <Text style={styles.description}>
          Your order is placed. Sit back and relax while we deliver your order!
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default PaymentResultScreen;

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
    paddingTop: 82,
  },
  successCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#12BFA2',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 38,
    lineHeight: 42,
    fontWeight: '700',
  },
  title: {
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '700',
    color: '#1F1F1F',
    textAlign: 'center',
  },
  description: {
    maxWidth: 260,
    marginTop: 8,
    fontSize: 12,
    lineHeight: 17,
    color: '#757575',
    textAlign: 'center',
  },
});
