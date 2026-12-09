import React, { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { usePayment } from '../../src/features/payment/hooks/usePayment';

const AddCardScreen = ({ navigation }) => {
  const { addCard } = usePayment();

  const [bankName, setBankName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const errors = useMemo(() => {
    const next = {};
    if (!bankName.trim()) {
      next.bankName = 'Card / bank name is required';
    }
    if (cardNumber.replace(/\D/g, '').length < 12) {
      next.cardNumber = 'Enter a valid card number';
    }
    if (!/^\d{2}\/\d{2}$/.test(expiry.trim())) {
      next.expiry = 'Use MM/YY format';
    }
    if (!/^\d{3,4}$/.test(cvv.trim())) {
      next.cvv = 'Enter valid CVV';
    }
    return next;
  }, [bankName, cardNumber, expiry, cvv]);

  const isValid = Object.keys(errors).length === 0;

  const handleExpiryChange = text => {
    const digits = text.replace(/\D/g, '').slice(0, 4);
    if (digits.length > 2) {
      setExpiry(`${digits.slice(0, 2)}/${digits.slice(2)}`);
    } else {
      setExpiry(digits);
    }
  };

  const handleSave = () => {
    setSubmitted(true);
    if (!isValid) {
      return;
    }
    const last4 = cardNumber.replace(/\D/g, '').slice(-4);
    addCard({ bankName, last4 });
    navigation?.goBack?.();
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
        <Text style={styles.headerTitle}>Add New Card</Text>
      </View>

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.card}>
            <Text style={styles.label}>Bank / Card Name *</Text>
            <TextInput
              value={bankName}
              onChangeText={setBankName}
              placeholder="e.g. HDFC Bank"
              placeholderTextColor="#9A9A9A"
              style={[
                styles.input,
                submitted && errors.bankName && styles.inputError,
              ]}
            />
            {submitted && errors.bankName ? (
              <Text style={styles.errorText}>{errors.bankName}</Text>
            ) : null}

            <Text style={[styles.label, styles.fieldSpacing]}>
              Card Number *
            </Text>
            <TextInput
              value={cardNumber}
              onChangeText={text =>
                setCardNumber(text.replace(/[^0-9]/g, '').slice(0, 16))
              }
              placeholder="1234 5678 9012 3456"
              placeholderTextColor="#9A9A9A"
              keyboardType="number-pad"
              maxLength={16}
              style={[
                styles.input,
                submitted && errors.cardNumber && styles.inputError,
              ]}
            />
            {submitted && errors.cardNumber ? (
              <Text style={styles.errorText}>{errors.cardNumber}</Text>
            ) : null}

            <View style={[styles.splitRow, styles.fieldSpacing]}>
              <View style={styles.splitCol}>
                <Text style={styles.label}>Expiry (MM/YY) *</Text>
                <TextInput
                  value={expiry}
                  onChangeText={handleExpiryChange}
                  placeholder="08/29"
                  placeholderTextColor="#9A9A9A"
                  keyboardType="number-pad"
                  maxLength={5}
                  style={[
                    styles.input,
                    submitted && errors.expiry && styles.inputError,
                  ]}
                />
                {submitted && errors.expiry ? (
                  <Text style={styles.errorText}>{errors.expiry}</Text>
                ) : null}
              </View>

              <View style={styles.splitCol}>
                <Text style={styles.label}>CVV *</Text>
                <TextInput
                  value={cvv}
                  onChangeText={text =>
                    setCvv(text.replace(/[^0-9]/g, '').slice(0, 4))
                  }
                  placeholder="123"
                  placeholderTextColor="#9A9A9A"
                  keyboardType="number-pad"
                  secureTextEntry
                  maxLength={4}
                  style={[
                    styles.input,
                    submitted && errors.cvv && styles.inputError,
                  ]}
                />
                {submitted && errors.cvv ? (
                  <Text style={styles.errorText}>{errors.cvv}</Text>
                ) : null}
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <View style={styles.footer}>
        <Pressable
          onPress={handleSave}
          style={({ pressed }) => [
            styles.saveButton,
            pressed && styles.saveButtonPressed,
          ]}
          accessibilityRole="button"
        >
          <Text style={styles.saveButtonText}>Save Card</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default AddCardScreen;

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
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
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F3EAE4',
  },
  fieldSpacing: {
    marginTop: 14,
  },
  label: {
    fontSize: 12.5,
    fontWeight: '500',
    color: '#333333',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E2E2E2',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#1F1F1F',
    backgroundColor: '#FFFFFF',
  },
  inputError: {
    borderColor: '#D32F2F',
  },
  errorText: {
    fontSize: 11.5,
    color: '#D32F2F',
    marginTop: 4,
  },
  splitRow: {
    flexDirection: 'row',
    gap: 10,
  },
  splitCol: {
    flex: 1,
  },
  footer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 14,
    borderTopWidth: 1,
    borderTopColor: '#F2E7DF',
  },
  saveButton: {
    backgroundColor: '#F05236',
    borderRadius: 10,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButtonPressed: {
    opacity: 0.9,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 15.5,
    fontWeight: '700',
  },
});
