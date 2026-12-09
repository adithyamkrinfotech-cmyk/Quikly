import { useCallback, useMemo, useState } from 'react';
import { authApi } from '../api';
import {
  normalizePhoneDigits,
  validatePersonName,
  validateSignUpPhone,
} from '../schema';

/**
 * Manages Qwikly Sign Up form state, field validation, phone OTP request,
 * verified phone locking, terms acceptance, and account creation.
 */
export function useRegister({ onOtpRequested, onAccountCreated } = {}) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [verifiedPhone, setVerifiedPhone] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isVerifyingPhone, setIsVerifyingPhone] = useState(false);
  const [isCreatingAccount, setIsCreatingAccount] = useState(false);

  const firstNameValidation = useMemo(
    () => validatePersonName(firstName, 'First Name'),
    [firstName],
  );
  const lastNameValidation = useMemo(
    () => validatePersonName(lastName, 'Last Name'),
    [lastName],
  );
  const phoneValidation = useMemo(
    () => validateSignUpPhone(phone),
    [phone],
  );

  const isPhoneVerified = Boolean(
    verifiedPhone && verifiedPhone === phoneValidation.value,
  );

  const canVerifyPhone = phoneValidation.valid && !isPhoneVerified;
  const canCreateAccount =
    firstNameValidation.valid &&
    lastNameValidation.valid &&
    isPhoneVerified &&
    acceptedTerms;

  const clearFieldError = useCallback(field => {
    setFieldErrors(prev => {
      if (!prev[field]) {
        return prev;
      }
      const next = { ...prev };
      delete next[field];
      return next;
    });
    setSubmitError('');
  }, []);

  const handleChangeFirstName = useCallback(
    text => {
      setFirstName(text);
      clearFieldError('firstName');
    },
    [clearFieldError],
  );

  const handleChangeLastName = useCallback(
    text => {
      setLastName(text);
      clearFieldError('lastName');
    },
    [clearFieldError],
  );

  const handleChangePhone = useCallback(
    rawText => {
      if (isPhoneVerified) {
        return;
      }
      const digits = normalizePhoneDigits(rawText).slice(0, 10);
      setPhone(digits);
      clearFieldError('phone');
    },
    [isPhoneVerified, clearFieldError],
  );

  const markPhoneVerified = useCallback(confirmedDigits => {
    const clean = normalizePhoneDigits(confirmedDigits).slice(0, 10);
    if (!clean) {
      return;
    }
    setPhone(clean);
    setVerifiedPhone(clean);
    setFieldErrors(prev => {
      if (!prev.phone) {
        return prev;
      }
      const next = { ...prev };
      delete next.phone;
      return next;
    });
    setSubmitError('');
  }, []);

  const handleVerifyPhone = useCallback(async () => {
    if (!phoneValidation.valid) {
      setFieldErrors(prev => ({ ...prev, phone: phoneValidation.error }));
      return null;
    }

    setIsVerifyingPhone(true);
    setFieldErrors(prev => {
      const next = { ...prev };
      delete next.phone;
      return next;
    });
    setSubmitError('');

    try {
      const response = await authApi.requestSignUpOtp(phoneValidation.value);
      if (!response.ok) {
        setFieldErrors(prev => ({
          ...prev,
          phone: response.message || 'Unable to verify phone number.',
        }));
        return response;
      }

      onOtpRequested?.(response);
      return response;
    } catch (err) {
      setFieldErrors(prev => ({
        ...prev,
        phone:
          err?.message || 'Unable to send verification OTP right now.',
      }));
      return null;
    } finally {
      setIsVerifyingPhone(false);
    }
  }, [phoneValidation, onOtpRequested]);

  const handleCreateAccount = useCallback(async () => {
    const nextErrors = {};
    if (!firstNameValidation.valid) {
      nextErrors.firstName = firstNameValidation.error;
    }
    if (!lastNameValidation.valid) {
      nextErrors.lastName = lastNameValidation.error;
    }
    if (!phoneValidation.valid) {
      nextErrors.phone = phoneValidation.error;
    } else if (!isPhoneVerified) {
      nextErrors.phone = 'Please verify your phone number before continuing.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return null;
    }

    if (!acceptedTerms) {
      setSubmitError('Please accept the Terms of Use and Privacy Policy.');
      return null;
    }

    setIsCreatingAccount(true);
    setSubmitError('');

    try {
      const response = await authApi.createSignUpAccount({
        firstName: firstNameValidation.value,
        lastName: lastNameValidation.value,
        phone: phoneValidation.value,
      });
      if (!response.ok) {
        setSubmitError(
          response.message || 'Unable to create account right now.',
        );
        return response;
      }

      onAccountCreated?.(response);
      return response;
    } catch (err) {
      setSubmitError(
        err?.message || 'Unable to create account right now. Please try again.',
      );
      return null;
    } finally {
      setIsCreatingAccount(false);
    }
  }, [
    firstNameValidation,
    lastNameValidation,
    phoneValidation,
    isPhoneVerified,
    acceptedTerms,
    onAccountCreated,
  ]);

  return {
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
  };
}

export default useRegister;
