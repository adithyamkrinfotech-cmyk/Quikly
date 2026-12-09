import { useNavigation, useRoute } from '@react-navigation/native';
import React, { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AppIcon } from '../../src/components/ui/Badge';
import { AuthSheetContainer } from '../../src/components/ui/BottomSheet';
import { Button } from '../../src/components/ui/Button';
import { ROUTES } from '../../src/constants/routes';
import {
  authApi,
  MAX_OTP_REQUESTS,
  OTP_COOLDOWN_SECONDS,
} from '../../src/features/auth/api';
import { OtpInput } from '../../src/features/auth/components/OtpInput';
import { useResendTimer } from '../../src/features/auth/hooks/useResendTimer';
import { formatPhoneDisplay, validateOtpCode } from '../../src/features/auth/schema';
import { colors } from '../../src/theme/colors';
import { radii, spacing } from '../../src/theme/spacing';
import HomeScreen from '../(tabs)/home';

/**
 * Sign Up Phone Verification OTP screen (Empty & Filled states).
 * Returns to Sign Up screen with verified phone number on success.
 */
export default function PhoneVerificationScreen() {
  const navigation = useNavigation();
  const route = useRoute();

  const {
    phone = '',
    displayPhone,
    requestsRemaining: initialRemaining = MAX_OTP_REQUESTS,
    cooldownSeconds: initialCooldown = OTP_COOLDOWN_SECONDS,
  } = route.params || {};

  const [otp, setOtp] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);

  const {
    secondsLeft,
    formattedTime,
    requestsRemaining,
    canResend,
    restartTimer,
  } = useResendTimer(initialCooldown, initialRemaining);

  const isComplete = validateOtpCode(otp).valid;
  const shownPhone = displayPhone || formatPhoneDisplay(phone);

  const handleChangeOtp = useCallback(nextOtp => {
    setOtp(nextOtp);
    setErrorMessage('');
  }, []);

  const handleVerifyPhoneNumber = useCallback(async () => {
    if (!isComplete) {
      setErrorMessage('Please enter the 4-digit OTP.');
      return null;
    }

    setIsVerifying(true);
    setErrorMessage('');

    try {
      const response = await authApi.verifySignUpOtp({ phone, otp });
      if (!response.ok || !response.verified) {
        setErrorMessage(
          response.message || 'Incorrect or expired OTP. Please try again.',
        );
        return response;
      }

      navigation.navigate(
        ROUTES.REGISTER,
        { verifiedPhone: phone },
        { merge: true, pop: true },
      );
      return response;
    } catch (err) {
      setErrorMessage(
        err?.message || 'Unable to verify OTP right now. Please try again.',
      );
      return null;
    } finally {
      setIsVerifying(false);
    }
  }, [isComplete, phone, otp, navigation]);

  const handleResendOtp = useCallback(async () => {
    if (!canResend || isResending) {
      return null;
    }

    setIsResending(true);
    setErrorMessage('');

    try {
      const response = await authApi.resendOtp({
        identifier: phone,
        channel: 'phone',
        requestsRemaining,
      });

      if (!response.ok) {
        setErrorMessage(response.message || 'Unable to resend OTP.');
        return response;
      }

      restartTimer(response.cooldownSeconds, response.requestsRemaining);
      setOtp('');
      return response;
    } catch (err) {
      setErrorMessage(
        err?.message || 'Unable to resend OTP right now. Please try again.',
      );
      return null;
    } finally {
      setIsResending(false);
    }
  }, [canResend, isResending, phone, requestsRemaining, restartTimer]);

  return (
    <AuthSheetContainer backdrop={<HomeScreen isBackdrop />}>
      <Text style={styles.heading}>Verify OTP</Text>
      <Text style={styles.subtitle}>
        We have sent an OTP to the phone number
      </Text>

      <View style={styles.identifierRow}>
        <Text style={styles.identifierText} numberOfLines={1}>
          {shownPhone}
        </Text>

        <Pressable
          onPress={() => navigation.goBack()}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Edit Phone Number"
          style={styles.editButton}
        >
          <AppIcon name="edit" size={16} color={colors.textCharcoal} />
          <Text style={styles.editText}>Edit Phone Number</Text>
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
        title="Verify Phone Number"
        onPress={handleVerifyPhoneNumber}
        disabled={!isComplete}
        loading={isVerifying}
        accessibilityLabel="Verify Phone Number"
        style={[
          styles.verifyBtn,
          isComplete ? styles.verifyBtnActive : styles.verifyBtnDisabled,
        ]}
        textStyle={
          isComplete ? styles.verifyTextActive : styles.verifyTextDisabled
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
  verifyBtn: {
    marginTop: spacing.xl + 4,
    borderRadius: radii.md - 2,
    minHeight: 48,
  },
  verifyBtnDisabled: {
    backgroundColor: colors.disabledButton,
    opacity: 1,
  },
  verifyBtnActive: {
    backgroundColor: colors.darkButton,
  },
  verifyTextDisabled: {
    color: colors.disabledButtonText,
    fontWeight: '600',
  },
  verifyTextActive: {
    color: colors.white,
    fontWeight: '600',
  },
});
