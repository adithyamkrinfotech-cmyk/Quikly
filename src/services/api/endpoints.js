/**
 * Backend API endpoint definitions.
 * Connect these paths when API_CONFIG.BASE_URL is configured.
 */
export const ENDPOINTS = {
  AUTH: {
    REQUEST_OTP: '/auth/otp/request',
    RESEND_OTP: '/auth/otp/resend',
    VERIFY_OTP: '/auth/otp/verify',
    REGISTER: '/auth/register',
    SIGNUP_CHECK_PHONE: '/auth/signup/check-phone',
    SIGNUP_REQUEST_OTP: '/auth/signup/otp/request',
    SIGNUP_VERIFY_OTP: '/auth/signup/otp/verify',
  },
  LOCATION: {
    CHECK_PINCODE: '/location/pincode/check',
    REVERSE_GEOCODE: '/location/reverse-geocode',
    SEARCH: '/location/search',
  },
  ADDRESSES: {
    LIST: '/addresses',
    CREATE: '/addresses',
  },
};

export default ENDPOINTS;
