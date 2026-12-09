import { useCallback, useEffect, useState } from 'react';
import { MAX_OTP_REQUESTS, OTP_COOLDOWN_SECONDS } from '../api';

export function formatCountdown(totalSeconds) {
  const safe = Math.max(0, Number(totalSeconds) || 0);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Manages OTP resend countdown timer and remaining request quota.
 */
export function useResendTimer(
  initialSeconds = OTP_COOLDOWN_SECONDS,
  initialRemaining = MAX_OTP_REQUESTS,
) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [requestsRemaining, setRequestsRemaining] = useState(initialRemaining);

  useEffect(() => {
    if (secondsLeft <= 0) {
      return undefined;
    }

    const interval = setInterval(() => {
      setSecondsLeft(prev => (prev > 1 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [secondsLeft]);

  const restartTimer = useCallback(
    (nextSeconds = OTP_COOLDOWN_SECONDS, nextRemaining) => {
      setSecondsLeft(nextSeconds);
      if (typeof nextRemaining === 'number') {
        setRequestsRemaining(Math.max(0, nextRemaining));
      }
    },
    [],
  );

  return {
    secondsLeft,
    formattedTime: formatCountdown(secondsLeft),
    requestsRemaining,
    canResend: secondsLeft === 0 && requestsRemaining > 0,
    restartTimer,
  };
}

export default useResendTimer;
