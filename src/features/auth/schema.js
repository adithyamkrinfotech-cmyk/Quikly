const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;
const PHONE_10_DIGITS_REGEX = /^\d{10}$/;
const NAME_REGEX = /^[A-Za-z][A-Za-z\s.'-]*$/;
const OTP_REGEX = /^\d{4}$/;

export function normalizePhoneDigits(rawValue) {
  const digits = String(rawValue || '').replace(/[^\d]/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function isPhoneLikeInput(rawValue) {
  const trimmed = String(rawValue || '').trim();
  if (!trimmed) {
    return false;
  }
  return !/[a-zA-Z@]/.test(trimmed) && /^[\d+\s-]+$/.test(trimmed);
}

export function sanitizeIdentifierInput(rawValue) {
  const value = String(rawValue || '');
  if (!value.trim()) {
    return '';
  }

  // If user is typing an email (contains letters or @), preserve email characters
  if (/[a-zA-Z@]/.test(value)) {
    return value.replace(/\s/g, '');
  }

  // Phone mode: allow only digits (strip leading +91 if pasted) and cap at 10 digits
  const strippedPrefix = value.replace(/^\+?91[\s-]?/, '');
  const digits = strippedPrefix.replace(/[^\d]/g, '').slice(0, 10);
  return digits;
}

export function isValidEmail(rawValue) {
  return EMAIL_REGEX.test(String(rawValue || '').trim());
}

export function isValidPhone(rawValue) {
  const trimmed = String(rawValue || '').trim();
  if (!trimmed || /[a-zA-Z@]/.test(trimmed)) {
    return false;
  }
  const normalized = normalizePhoneDigits(trimmed);
  return (
    INDIAN_MOBILE_REGEX.test(normalized) ||
    PHONE_10_DIGITS_REGEX.test(normalized)
  );
}

export function formatPhoneDisplay(rawPhone) {
  const digits = normalizePhoneDigits(rawPhone);
  return digits ? `+91 ${digits}` : '';
}

export function validateLoginIdentifier(rawValue) {
  const trimmed = String(rawValue || '').trim();
  if (!trimmed) {
    return {
      valid: false,
      type: 'empty',
      normalized: '',
      displayValue: '',
      error: 'Please enter your email ID or 10-digit phone number.',
    };
  }

  if (isValidEmail(trimmed)) {
    const email = trimmed.toLowerCase();
    return {
      valid: true,
      type: 'email',
      normalized: email,
      displayValue: email,
      error: '',
    };
  }

  if (isValidPhone(trimmed)) {
    const digits = normalizePhoneDigits(trimmed);
    return {
      valid: true,
      type: 'phone',
      normalized: digits,
      displayValue: `+91 ${digits}`,
      error: '',
    };
  }

  return {
    valid: false,
    type: 'invalid',
    normalized: trimmed,
    displayValue: trimmed,
    error: isPhoneLikeInput(trimmed)
      ? 'Enter a valid 10-digit Indian mobile number.'
      : 'Enter a valid email ID or 10-digit phone number.',
  };
}

export function validatePersonName(rawName, fieldLabel = 'Name') {
  const trimmed = String(rawName || '').trim();
  if (!trimmed) {
    return {
      valid: false,
      value: '',
      error: `${fieldLabel} is required.`,
    };
  }
  if (!NAME_REGEX.test(trimmed)) {
    return {
      valid: false,
      value: trimmed,
      error: `Enter a valid ${fieldLabel.toLowerCase()}.`,
    };
  }
  return {
    valid: true,
    value: trimmed,
    error: '',
  };
}

export function validateSignUpPhone(rawPhone) {
  const digits = normalizePhoneDigits(rawPhone);
  if (!digits) {
    return {
      valid: false,
      value: '',
      error: 'Phone number is required.',
    };
  }
  if (!INDIAN_MOBILE_REGEX.test(digits)) {
    return {
      valid: false,
      value: digits,
      error: 'Enter a valid 10-digit Indian mobile number.',
    };
  }
  return {
    valid: true,
    value: digits,
    displayValue: `+91 ${digits}`,
    error: '',
  };
}

export function validateOtpCode(rawOtp) {
  const cleaned = String(rawOtp || '').trim();
  if (!OTP_REGEX.test(cleaned)) {
    return {
      valid: false,
      value: cleaned,
      error: 'Please enter the 4-digit OTP.',
    };
  }
  return {
    valid: true,
    value: cleaned,
    error: '',
  };
}

export default {
  isValidEmail,
  isValidPhone,
  isPhoneLikeInput,
  sanitizeIdentifierInput,
  normalizePhoneDigits,
  formatPhoneDisplay,
  validateLoginIdentifier,
  validatePersonName,
  validateSignUpPhone,
  validateOtpCode,
};
