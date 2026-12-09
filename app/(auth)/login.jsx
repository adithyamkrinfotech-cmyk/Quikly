import { useNavigation } from '@react-navigation/native';
import React, { useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AuthSheetContainer } from '../../src/components/ui/BottomSheet';
import { Button } from '../../src/components/ui/Button';
import { ROUTES } from '../../src/constants/routes';
import { PhoneField } from '../../src/features/auth/components/PhoneField';
import { useLogin } from '../../src/features/auth/hooks/useLogin';
import { colors } from '../../src/theme/colors';
import { radii, spacing } from '../../src/theme/spacing';
import HomeScreen from '../(tabs)/home';

/**
 * Auth Login screen implementing Empty, Entered (+91 / email), and Invalid states.
 */
export default function LoginScreen() {
  const navigation = useNavigation();

  const handleOtpRequested = useCallback(
    result => {
      navigation.navigate(ROUTES.VERIFY_OTP, {
        identifier: result.identifier,
        displayIdentifier: result.displayIdentifier,
        channel: result.channel,
        requestsRemaining: result.requestsRemaining,
        cooldownSeconds: result.cooldownSeconds,
      });
    },
    [navigation],
  );

  const {
    identifier,
    isPhoneMode,
    isFormatValid,
    infoMessage,
    errorType,
    errorMessage,
    isSubmitting,
    handleChangeIdentifier,
    handleContinue,
  } = useLogin({ onSuccess: handleOtpRequested });

  const handleGoToRegister = useCallback(() => {
    navigation.navigate(ROUTES.REGISTER, {
      prefillIdentifier: identifier.trim(),
    });
  }, [navigation, identifier]);

  const subtitle = identifier.trim()
    ? 'Login and start exploring your location'
    : 'Login and start exploring restaurants';

  return (
    <AuthSheetContainer backdrop={<HomeScreen isBackdrop />}>
      <Text style={styles.heading}>Welcome!</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>

      <View style={styles.fieldWrap}>
        <PhoneField
          value={identifier}
          onChangeText={handleChangeIdentifier}
          isPhoneMode={isPhoneMode}
          infoMessage={infoMessage}
          errorMessage={errorMessage}
          errorType={errorType}
          onPressRegisterNow={handleGoToRegister}
          editable={!isSubmitting}
        />
      </View>

      <Button
        title="Continue"
        onPress={handleContinue}
        disabled={!isFormatValid}
        loading={isSubmitting}
        accessibilityLabel="Continue"
        style={[
          styles.continueBtn,
          isFormatValid ? styles.continueBtnActive : styles.continueBtnDisabled,
        ]}
        textStyle={
          isFormatValid
            ? styles.continueTextActive
            : styles.continueTextDisabled
        }
      />

      <Text style={styles.noAccountText}>Do not have an account?</Text>

      <Pressable
        onPress={handleGoToRegister}
        accessibilityRole="button"
        accessibilityLabel="Register Now"
        style={({ pressed }) => [
          styles.registerBtn,
          pressed && styles.registerBtnPressed,
        ]}
      >
        <Text style={styles.registerBtnText}>Register Now</Text>
      </Pressable>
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
  fieldWrap: {
    marginTop: spacing.xl,
  },
  continueBtn: {
    marginTop: spacing.xl,
    borderRadius: radii.md - 2,
    minHeight: 48,
  },
  continueBtnDisabled: {
    backgroundColor: colors.disabledButton,
    opacity: 1,
  },
  continueBtnActive: {
    backgroundColor: colors.darkButton,
  },
  continueTextDisabled: {
    color: colors.disabledButtonText,
    fontWeight: '600',
  },
  continueTextActive: {
    color: colors.white,
    fontWeight: '600',
  },
  noAccountText: {
    textAlign: 'center',
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: spacing.xl + 2,
    marginBottom: spacing.md,
  },
  registerBtn: {
    minHeight: 48,
    borderRadius: radii.md - 2,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  registerBtnPressed: {
    backgroundColor: '#F9FAFB',
  },
  registerBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textCharcoal,
  },
});
