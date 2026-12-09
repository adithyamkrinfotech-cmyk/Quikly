import { apiRequest, isApiConfigured } from '../../services/api/client';
import { ENDPOINTS } from '../../services/api/endpoints';
import { tokenStorage } from '../../services/auth/tokenStorage';
import {
  validateLoginIdentifier,
  validateOtpCode,
  validatePersonName,
  validateSignUpPhone,
} from './schema';

const DEMO_REGISTERED_ACCOUNTS = new Set([
  'saralpv@gmail.com',
  '9876543210',
]);

export const MAX_OTP_REQUESTS = 4;
export const OTP_COOLDOWN_SECONDS = 60;

export const authApi = {
  /**
   * Validates identifier and requests an OTP for login.
   */
  async requestLoginOtp(rawIdentifier) {
    const validation = validateLoginIdentifier(rawIdentifier);
    if (!validation.valid) {
      return {
        ok: false,
        code: 'INVALID_FORMAT',
        message: validation.error,
      };
    }

    if (isApiConfigured()) {
      try {
        const response = await apiRequest(ENDPOINTS.AUTH.REQUEST_OTP, {
          method: 'POST',
          body: {
            identifier:
              validation.type === 'phone'
                ? `+91${validation.normalized}`
                : validation.normalized,
            channel: validation.type,
          },
        });
        return {
          ok: true,
          identifier: validation.normalized,
          displayIdentifier: validation.displayValue,
          channel: validation.type,
          requestsRemaining:
            response?.requestsRemaining ?? MAX_OTP_REQUESTS,
          cooldownSeconds: response?.cooldownSeconds ?? OTP_COOLDOWN_SECONDS,
        };
      } catch (err) {
        if (err?.status === 404) {
          return {
            ok: false,
            code: 'ACCOUNT_NOT_FOUND',
            channel: validation.type,
            message:
              validation.type === 'email'
                ? 'Email ID is not recognised. Use a registered email / phone number to login.'
                : 'Phone Number is not recognised. Use a registered email / phone number to login.',
          };
        }
        throw err;
      }
    }

    if (!DEMO_REGISTERED_ACCOUNTS.has(validation.normalized)) {
      return {
        ok: false,
        code: 'ACCOUNT_NOT_FOUND',
        channel: validation.type,
        message:
          validation.type === 'email'
            ? 'Email ID is not recognised. Use a registered email / phone number to login.'
            : 'Phone Number is not recognised. Use a registered email / phone number to login.',
      };
    }

    return {
      ok: true,
      identifier: validation.normalized,
      displayIdentifier: validation.displayValue,
      channel: validation.type,
      requestsRemaining: MAX_OTP_REQUESTS,
      cooldownSeconds: OTP_COOLDOWN_SECONDS,
    };
  },

  /**
   * Resends OTP while respecting remaining request quota.
   */
  async resendOtp({ identifier, channel, requestsRemaining }) {
    if (requestsRemaining <= 0) {
      return {
        ok: false,
        code: 'LIMIT_REACHED',
        message: 'Maximum OTP resend limit reached. Please try again later.',
      };
    }

    if (isApiConfigured()) {
      const response = await apiRequest(ENDPOINTS.AUTH.RESEND_OTP, {
        method: 'POST',
        body: {
          identifier: channel === 'phone' ? `+91${identifier}` : identifier,
          channel,
        },
      });
      return {
        ok: true,
        requestsRemaining:
          response?.requestsRemaining ?? Math.max(0, requestsRemaining - 1),
        cooldownSeconds: response?.cooldownSeconds ?? OTP_COOLDOWN_SECONDS,
      };
    }

    return {
      ok: true,
      requestsRemaining: Math.max(0, requestsRemaining - 1),
      cooldownSeconds: OTP_COOLDOWN_SECONDS,
    };
  },

  /**
   * Verifies the 4-digit OTP code and persists session token.
   */
  async verifyOtp({ identifier, channel = 'email', otp }) {
    const otpValidation = validateOtpCode(otp);
    if (!otpValidation.valid) {
      return {
        ok: false,
        code: 'INVALID_OTP',
        message: otpValidation.error,
      };
    }

    if (isApiConfigured()) {
      const response = await apiRequest(ENDPOINTS.AUTH.VERIFY_OTP, {
        method: 'POST',
        body: {
          identifier: channel === 'phone' ? `+91${identifier}` : identifier,
          otp: otpValidation.value,
        },
      });
      const token = response?.token || '';
      const user = response?.user || { identifier };
      tokenStorage.setSession({ token, user });
      return { ok: true, token, user };
    }

    const fallbackUser = { identifier };
    tokenStorage.setSession({ token: '', user: fallbackUser });
    return {
      ok: true,
      token: '',
      user: fallbackUser,
    };
  },

  /**
   * Registers an email/phone locally (or via backend API when configured).
   */
  async registerAccount(rawIdentifier) {
    const validation = validateLoginIdentifier(rawIdentifier);
    if (!validation.valid) {
      return {
        ok: false,
        code: 'INVALID_FORMAT',
        message: validation.error,
      };
    }

    if (isApiConfigured()) {
      const response = await apiRequest(ENDPOINTS.AUTH.REGISTER, {
        method: 'POST',
        body: {
          identifier:
            validation.type === 'phone'
              ? `+91${validation.normalized}`
              : validation.normalized,
          channel: validation.type,
        },
      });
      return {
        ok: true,
        identifier: validation.normalized,
        displayIdentifier: validation.displayValue,
        channel: validation.type,
        ...response,
      };
    }

    DEMO_REGISTERED_ACCOUNTS.add(validation.normalized);
    return {
      ok: true,
      identifier: validation.normalized,
      displayIdentifier: validation.displayValue,
      channel: validation.type,
    };
  },

  /**
   * Checks phone availability and requests a Sign Up verification OTP.
   */
  async requestSignUpOtp(rawPhone) {
    const phoneCheck = validateSignUpPhone(rawPhone);
    if (!phoneCheck.valid) {
      return {
        ok: false,
        code: 'INVALID_PHONE',
        message: phoneCheck.error,
      };
    }

    if (isApiConfigured()) {
      try {
        const response = await apiRequest(ENDPOINTS.AUTH.SIGNUP_REQUEST_OTP, {
          method: 'POST',
          body: {
            phone: `+91${phoneCheck.value}`,
          },
        });
        return {
          ok: true,
          phone: phoneCheck.value,
          displayPhone: phoneCheck.displayValue,
          requestsRemaining:
            response?.requestsRemaining ?? MAX_OTP_REQUESTS,
          cooldownSeconds: response?.cooldownSeconds ?? OTP_COOLDOWN_SECONDS,
        };
      } catch (err) {
        if (err?.status === 409) {
          return {
            ok: false,
            code: 'PHONE_ALREADY_REGISTERED',
            message: 'Phone number already registered',
          };
        }
        throw err;
      }
    }

    if (DEMO_REGISTERED_ACCOUNTS.has(phoneCheck.value)) {
      return {
        ok: false,
        code: 'PHONE_ALREADY_REGISTERED',
        message: 'Phone number already registered',
      };
    }

    return {
      ok: true,
      phone: phoneCheck.value,
      displayPhone: phoneCheck.displayValue,
      requestsRemaining: MAX_OTP_REQUESTS,
      cooldownSeconds: OTP_COOLDOWN_SECONDS,
    };
  },

  /**
   * Verifies the 4-digit OTP for Sign Up phone verification.
   */
  async verifySignUpOtp({ phone, otp }) {
    const otpValidation = validateOtpCode(otp);
    if (!otpValidation.valid) {
      return {
        ok: false,
        code: 'INVALID_OTP',
        message: otpValidation.error,
      };
    }

    if (isApiConfigured()) {
      const response = await apiRequest(ENDPOINTS.AUTH.SIGNUP_VERIFY_OTP, {
        method: 'POST',
        body: {
          phone: `+91${phone}`,
          otp: otpValidation.value,
        },
      });
      return {
        ok: true,
        verified: Boolean(response?.verified ?? true),
        verificationToken: response?.verificationToken || '',
      };
    }

    return {
      ok: true,
      verified: true,
      verificationToken: '',
    };
  },

  /**
   * Creates the Sign Up user account after phone verification and terms acceptance.
   */
  async createSignUpAccount({ firstName, lastName, phone }) {
    const fn = validatePersonName(firstName, 'First Name');
    const ln = validatePersonName(lastName, 'Last Name');
    const ph = validateSignUpPhone(phone);

    if (!fn.valid) {
      return { ok: false, code: 'INVALID_FIRST_NAME', message: fn.error };
    }
    if (!ln.valid) {
      return { ok: false, code: 'INVALID_LAST_NAME', message: ln.error };
    }
    if (!ph.valid) {
      return { ok: false, code: 'INVALID_PHONE', message: ph.error };
    }

    if (isApiConfigured()) {
      const response = await apiRequest(ENDPOINTS.AUTH.REGISTER, {
        method: 'POST',
        body: {
          firstName: fn.value,
          lastName: ln.value,
          phone: `+91${ph.value}`,
        },
      });
      const token = response?.token || '';
      const user = response?.user || {
        firstName: fn.value,
        lastName: ln.value,
        phone: ph.value,
      };
      tokenStorage.setSession({ token, user });
      return { ok: true, token, user };
    }

    DEMO_REGISTERED_ACCOUNTS.add(ph.value);
    const user = {
      firstName: fn.value,
      lastName: ln.value,
      phone: ph.value,
    };
    tokenStorage.setSession({ token: '', user });
    return { ok: true, token: '', user };
  },
};

export default authApi;
