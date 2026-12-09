import { useNavigation, useRoute } from '@react-navigation/native';
import React, { useCallback, useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AuthSheetContainer } from '../../src/components/ui/BottomSheet';
import { Button } from '../../src/components/ui/Button';
import { Input } from '../../src/components/ui/Input';
import { ROUTES } from '../../src/constants/routes';
import { PhoneNumberInput } from '../../src/features/auth/components/PhoneField';
import { TermsCheckbox } from '../../src/features/auth/components/TermsCheckbox';
import { useRegister } from '../../src/features/auth/hooks/useRegister';
import { isPhoneLikeInput, normalizePhoneDigits } from '../../src/features/auth/schema';
import { colors } from '../../src/theme/colors';
import { radii, spacing } from '../../src/theme/spacing';
import HomeScreen from '../(tabs)/home';

/**
 * Qwikly Sign Up Screen covering Empty, Details Entered, Phone Already Registered,
 * and Phone Verified states.
 */
export default function SignUpScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const prefill = route.params?.prefillIdentifier || '';
  const verifiedPhoneParam = route.params?.verifiedPhone || '';

  const handleOtpRequested = useCallback(
    result => {
      navigation.navigate(ROUTES.REGISTER_OTP, {
        phone: result.phone,
        displayPhone: result.displayPhone,
        requestsRemaining: result.requestsRemaining,
        cooldownSeconds: result.cooldownSeconds,
      });
    },
    [navigation],
  );

  const handleAccountCreated = useCallback(() => {
    navigation.reset({
      index: 0,
      routes: [{ name: ROUTES.HOME }],
    });
  }, [navigation]);

  const {
    firstName,
    lastName,
    phone,
    isPhoneVerified,
    canVerifyPhone,
    acceptedTerms,
    setAcceptedTerms,
    fieldErrors,
    submitError,
    isVerifyingPhone,
    isCreatingAccount,
    canCreateAccount,
    handleChangeFirstName,
    handleChangeLastName,
    handleChangePhone,
    handleVerifyPhone,
    markPhoneVerified,
    handleCreateAccount,
  } = useRegister({
    onOtpRequested: handleOtpRequested,
    onAccountCreated: handleAccountCreated,
  });

  useEffect(() => {
    if (prefill && !phone && isPhoneLikeInput(prefill)) {
      handleChangePhone(normalizePhoneDigits(prefill));
    }
  }, [prefill, phone, handleChangePhone]);

  useEffect(() => {
    if (verifiedPhoneParam) {
      markPhoneVerified(verifiedPhoneParam);
    }
  }, [verifiedPhoneParam, markPhoneVerified]);

  return (
    <AuthSheetContainer backdrop={<HomeScreen isBackdrop />}>
      <Text style={styles.heading}>Almost Done</Text>
      <Text style={styles.subtitle}>
        Let&apos;s start off by creating an account for you.
      </Text>

      <View style={styles.formFields}>
        <Input
          label="First Name"
          required
          value={firstName}
          onChangeText={handleChangeFirstName}
          placeholder="Enter first name here"
          error={fieldErrors.firstName}
          autoCapitalize="words"
          returnKeyType="next"
          editable={!isCreatingAccount}
          accessibilityLabel="First Name"
        />

        <Input
          label="Last Name"
          required
          value={lastName}
          onChangeText={handleChangeLastName}
          placeholder="Enter last name here"
          error={fieldErrors.lastName}
          autoCapitalize="words"
          returnKeyType="next"
          editable={!isCreatingAccount}
          accessibilityLabel="Last Name"
        />

        <PhoneNumberInput
          value={phone}
          onChangeText={handleChangePhone}
          onPressVerify={handleVerifyPhone}
          canVerify={canVerifyPhone}
          isVerifying={isVerifyingPhone}
          isVerified={isPhoneVerified}
          errorMessage={fieldErrors.phone}
          editable={!isCreatingAccount}
        />
      </View>

      <View style={styles.termsWrap}>
        <TermsCheckbox
          checked={acceptedTerms}
          onToggle={() => setAcceptedTerms(prev => !prev)}
        />
      </View>

      {submitError ? (
        <Text style={styles.submitError}>{submitError}</Text>
      ) : null}

      <Button
        title="Create Account"
        onPress={handleCreateAccount}
        disabled={!canCreateAccount}
        loading={isCreatingAccount}
        accessibilityLabel="Create Account"
        style={[
          styles.createBtn,
          canCreateAccount ? styles.createBtnActive : styles.createBtnDisabled,
        ]}
        textStyle={
          canCreateAccount
            ? styles.createTextActive
            : styles.createTextDisabled
        }
      />
    </AuthSheetContainer>
  );
}

const styles = StyleSheet.create({
  heading: {
    fontSize: 23,
    lineHeight: 28,
    fontWeight: '600',
    color: colors.textCharcoal,
  },
  subtitle: {
    fontSize: 13.5,
    lineHeight: 20,
    color: colors.textSecondary,
    marginTop: spacing.xs + 2,
  },
  formFields: {
    marginTop: spacing.lg + 2,
    gap: spacing.md + 2,
  },
  termsWrap: {
    marginTop: spacing.lg,
  },
  submitError: {
    fontSize: 12.5,
    color: colors.error,
    marginTop: spacing.sm,
  },
  createBtn: {
    marginTop: spacing.xl,
    borderRadius: radii.md - 2,
    minHeight: 48,
  },
  createBtnDisabled: {
    backgroundColor: colors.disabledButton,
    opacity: 1,
  },
  createBtnActive: {
    backgroundColor: colors.darkButton,
  },
  createTextDisabled: {
    color: colors.disabledButtonText,
    fontWeight: '600',
  },
  createTextActive: {
    color: colors.white,
    fontWeight: '600',
  },
});
