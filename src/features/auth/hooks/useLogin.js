import { useCallback, useMemo, useState } from 'react';
import { authApi } from '../api';
import {
  isPhoneLikeInput,
  sanitizeIdentifierInput,
  validateLoginIdentifier,
} from '../schema';

export function useLogin({ onSuccess } = {}) {
  const [identifier, setIdentifier] = useState('');
  const [errorType, setErrorType] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isPhoneMode = useMemo(
    () => isPhoneLikeInput(identifier),
    [identifier],
  );

  const validation = useMemo(
    () => validateLoginIdentifier(identifier),
    [identifier],
  );

  const infoMessage = useMemo(() => {
    if (errorMessage || !identifier.trim()) {
      return '';
    }
    if (isPhoneMode) {
      return 'Enter registered Email ID / Phone Number';
    }
    return '';
  }, [identifier, errorMessage, isPhoneMode]);

  const handleChangeIdentifier = useCallback(text => {
    const sanitized = sanitizeIdentifierInput(text);
    setIdentifier(sanitized);
    setErrorType(null);
    setErrorMessage('');
  }, []);

  const handleContinue = useCallback(async () => {
    if (!validation.valid) {
      setErrorType('format');
      setErrorMessage(validation.error);
      return null;
    }

    setIsSubmitting(true);
    setErrorType(null);
    setErrorMessage('');

    try {
      const response = await authApi.requestLoginOtp(identifier);
      if (!response.ok) {
        setErrorType(
          response.code === 'ACCOUNT_NOT_FOUND' ? 'not_found' : 'format',
        );
        setErrorMessage(response.message);
        return response;
      }

      onSuccess?.(response);
      return response;
    } catch (err) {
      setErrorType('format');
      setErrorMessage(
        err?.message || 'Unable to send OTP right now. Please try again.',
      );
      return null;
    } finally {
      setIsSubmitting(false);
    }
  }, [identifier, validation, onSuccess]);

  return {
    identifier,
    isPhoneMode,
    isFormatValid: validation.valid,
    identifierType: validation.type,
    infoMessage,
    errorType,
    errorMessage,
    isSubmitting,
    handleChangeIdentifier,
    handleContinue,
  };
}

export default useLogin;
