import { useCallback, useState } from 'react';
import { authApi, MAX_OTP_REQUESTS, OTP_COOLDOWN_SECONDS } from '../api';
import { validateOtpCode } from '../schema';
import { useResendTimer } from './useResendTimer';

export function useOtp({
  identifier,
  channel = 'email',
  initialCooldown = OTP_COOLDOWN_SECONDS,
  initialRemaining = MAX_OTP_REQUESTS,
  onVerified,
} = {}) {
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

  const handleChangeOtp = useCallback(nextOtp => {
    setOtp(nextOtp);
    setErrorMessage('');
  }, []);

  const handleVerifyOtp = useCallback(async () => {
    if (!isComplete) {
      setErrorMessage('Please enter the 4-digit OTP.');
      return null;
    }

    setIsVerifying(true);
    setErrorMessage('');

    try {
      const response = await authApi.verifyOtp({ identifier, channel, otp });
      if (!response.ok) {
        setErrorMessage(response.message || 'Invalid OTP. Please try again.');
        return response;
      }

      onVerified?.(response);
      return response;
    } catch (err) {
      setErrorMessage(
        err?.message || 'Unable to verify OTP right now. Please try again.',
      );
      return null;
    } finally {
      setIsVerifying(false);
    }
  }, [identifier, channel, otp, isComplete, onVerified]);

  const handleResendOtp = useCallback(async () => {
    if (!canResend || isResending) {
      return null;
    }

    setIsResending(true);
    setErrorMessage('');

    try {
      const response = await authApi.resendOtp({
        identifier,
        channel,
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
      setErrorMessage(err?.message || 'Unable to resend OTP right now.');
      return null;
    } finally {
      setIsResending(false);
    }
  }, [canResend, isResending, identifier, channel, requestsRemaining, restartTimer]);

  return {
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
  };
}

export default useOtp;
