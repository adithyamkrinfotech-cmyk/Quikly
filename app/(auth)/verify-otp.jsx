import { useNavigation, useRoute } from '@react-navigation/native';
import React, { useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AppIcon } from '../../src/components/ui/Badge';
import { AuthSheetContainer } from '../../src/components/ui/BottomSheet';
import { Button } from '../../src/components/ui/Button';
import { ROUTES } from '../../src/constants/routes';
import {
  MAX_OTP_REQUESTS,
  OTP_COOLDOWN_SECONDS,
} from '../../src/features/auth/api';
import { OtpInput } from '../../src/features/auth/components/OtpInput';
import { useOtp } from '../../src/features/auth/hooks/useOtp';
import { formatPhoneDisplay } from '../../src/features/auth/schema';
import { colors } from '../../src/theme/colors';
import { radii, spacing } from '../../src/theme/spacing';
import HomeScreen from '../(tabs)/home';

/**
 * Auth Verify OTP screen implementing Empty (countdown) and Filled states.
 */
export default function VerifyOtpScreen() {
  const navigation = useNavigation();
  const route = useRoute();

  const {
    identifier = '9876543210',
    displayIdentifier,
    channel = 'phone',
    requestsRemaining: initialRemaining = MAX_OTP_REQUESTS,
    cooldownSeconds: initialCooldown = OTP_COOLDOWN_SECONDS,
  } = route.params || {};

  const handleVerified = useCallback(() => {
    navigation.reset({
      index: 0,
      routes: [{ name: ROUTES.HOME }],
    });
  }, [navigation]);

  const {
    otp,
    isComplete,
    errorMessage,
    isVerifying,
    isResending,
    secondsLeft,
    formattedTime,
    requestsRemaining,
    canResend,
    handleChangeOtp,
    handleVerifyOtp,
    handleResendOtp,
  } = useOtp({
    identifier,
    channel,
    initialCooldown,
    initialRemaining,
    onVerified: handleVerified,
  });

  const isEmail = channel === 'email';
  const subtitle = isEmail
    ? 'We have sent an OTP to the verified email ID'
    : 'We have sent an OTP to the verified phone number';
  const editLabel = isEmail ? 'Edit Email ID' : 'Edit Phone Number';
  const shownIdentifier =
    displayIdentifier ||
    (isEmail ? identifier : formatPhoneDisplay(identifier));

  return (
    <AuthSheetContainer backdrop={<HomeScreen isBackdrop />}>
      <Text style={styles.heading}>Verify OTP</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>

      <View style={styles.identifierRow}>
        <Text style={styles.identifierText} numberOfLines={1}>
          {shownIdentifier}
        </Text>

        <Pressable
          onPress={() => navigation.goBack()}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={editLabel}
          style={styles.editButton}
        >
          <AppIcon name="edit" size={16} color={colors.textCharcoal} />
          <Text style={styles.editText}>{editLabel}</Text>
        </Pressable>
      </View>

      <View style={styles.otpWrap}>
        <OtpInput
          value={otp}
          onChange={handleChangeOtp}
          error={errorMessage}
          editable={!isVerifying}
        />
      </View>

      <View style={styles.resendSection}>
        <View style={styles.resendTopRow}>
          <Text style={styles.didntReceive}>Didn&apos;t receive OTP?</Text>

          {secondsLeft > 0 ? (
            <Text style={styles.countdownText}>
              Resend in {formattedTime}
            </Text>
          ) : canResend ? (
            <Pressable
              onPress={handleResendOtp}
              disabled={isResending}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Resend OTP"
            >
              <Text style={styles.resendActiveText}>
                {isResending ? 'Sending...' : 'Resend'}
              </Text>
            </Pressable>
          ) : (
            <Text style={styles.countdownText}>Resend unavailable</Text>
          )}
        </View>

        <Text style={styles.remainingText}>
          ({requestsRemaining}{' '}
          {requestsRemaining === 1 ? 'Request' : 'Requests'} Remaining)
        </Text>
      </View>

      <Button
        title="Login"
        onPress={handleVerifyOtp}
        disabled={!isComplete}
        loading={isVerifying}
        accessibilityLabel="Login"
        style={[
          styles.loginBtn,
          isComplete ? styles.loginBtnActive : styles.loginBtnDisabled,
        ]}
        textStyle={
          isComplete ? styles.loginTextActive : styles.loginTextDisabled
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
  identifierRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.lg,
    gap: spacing.sm,
  },
  identifierText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: colors.textCharcoal,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  editText: {
    fontSize: 13.5,
    fontWeight: '500',
    color: colors.textCharcoal,
    textDecorationLine: 'underline',
  },
  otpWrap: {
    marginTop: spacing.xl,
  },
  resendSection: {
    marginTop: spacing.lg,
  },
  resendTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  didntReceive: {
    fontSize: 13.5,
    color: colors.textSecondary,
  },
  countdownText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#A1A6AE',
  },
  resendActiveText: {
    fontSize: 14.5,
    fontWeight: '600',
    color: colors.textCharcoal,
  },
  remainingText: {
    textAlign: 'right',
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
  },
  loginBtn: {
    marginTop: spacing.xl + 4,
    borderRadius: radii.md - 2,
    minHeight: 48,
  },
  loginBtnDisabled: {
    backgroundColor: colors.disabledButton,
    opacity: 1,
  },
  loginBtnActive: {
    backgroundColor: colors.darkButton,
  },
  loginTextDisabled: {
    color: colors.disabledButtonText,
    fontWeight: '600',
  },
  loginTextActive: {
    color: colors.white,
    fontWeight: '600',
  },
});
