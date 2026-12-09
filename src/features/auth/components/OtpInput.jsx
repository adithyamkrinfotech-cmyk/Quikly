import React, { useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { useAuthSheetScroll } from '../../../components/ui/BottomSheet';
import { colors } from '../../../theme/colors';
import { radii, spacing } from '../../../theme/spacing';

const OTP_LENGTH = 4;

/**
 * Reusable 4-digit OTP input component with auto-focus, auto-advance,
 * multi-digit paste handling, and backspace navigation.
 */
export function OtpInput({
  value = '',
  onChange,
  error = '',
  autoFocus = true,
  editable = true,
}) {
  const inputRefs = useRef([]);
  const [focusedIndex, setFocusedIndex] = useState(autoFocus ? 0 : -1);
  const { notifyInputFocus } = useAuthSheetScroll();

  const digits = Array.from({ length: OTP_LENGTH }, (_, idx) => value[idx] || '');

  useEffect(() => {
    if (!autoFocus) {
      return undefined;
    }
    const timer = setTimeout(() => {
      inputRefs.current[0]?.focus?.();
    }, 80);
    return () => clearTimeout(timer);
  }, [autoFocus]);

  const handleDigitChange = useCallback(
    (index, rawText) => {
      const cleaned = rawText.replace(/[^\d]/g, '');

      if (cleaned.length > 1) {
        const nextOtp = cleaned.slice(0, OTP_LENGTH);
        onChange(nextOtp);
        const focusTarget = Math.min(nextOtp.length - 1, OTP_LENGTH - 1);
        inputRefs.current[focusTarget]?.focus?.();
        return;
      }

      const nextDigits = [...digits];
      nextDigits[index] = cleaned;
      const joined = nextDigits.join('').slice(0, OTP_LENGTH);
      onChange(joined);

      if (cleaned && index < OTP_LENGTH - 1) {
        inputRefs.current[index + 1]?.focus?.();
      }
    },
    [digits, onChange],
  );

  const handleKeyPress = useCallback(
    (index, event) => {
      if (event.nativeEvent.key !== 'Backspace') {
        return;
      }

      if (digits[index]) {
        const nextDigits = [...digits];
        nextDigits[index] = '';
        onChange(nextDigits.join(''));
        return;
      }

      if (index > 0) {
        const nextDigits = [...digits];
        nextDigits[index - 1] = '';
        onChange(nextDigits.join(''));
        inputRefs.current[index - 1]?.focus?.();
      }
    },
    [digits, onChange],
  );

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>
        OTP <Text style={styles.asterisk}>*</Text>
      </Text>

      <View style={styles.boxesRow}>
        {digits.map((digit, index) => {
          const isFocused = focusedIndex === index;
          const hasError = Boolean(error);

          return (
            <TextInput
              key={index}
              ref={el => {
                inputRefs.current[index] = el;
              }}
              value={digit}
              onChangeText={text => handleDigitChange(index, text)}
              onKeyPress={event => handleKeyPress(index, event)}
              onFocus={() => {
                setFocusedIndex(index);
                notifyInputFocus();
              }}
              onBlur={() =>
                setFocusedIndex(prev => (prev === index ? -1 : prev))
              }
              keyboardType="number-pad"
              maxLength={index === 0 ? OTP_LENGTH : 1}
              textContentType="oneTimeCode"
              autoComplete="sms-otp"
              editable={editable}
              selectTextOnFocus
              accessibilityLabel={`OTP digit ${index + 1}`}
              style={[
                styles.box,
                isFocused && styles.boxFocused,
                hasError && styles.boxError,
              ]}
            />
          );
        })}
      </View>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  label: {
    fontSize: 13.5,
    lineHeight: 18,
    fontWeight: '500',
    color: colors.textCharcoal,
    marginBottom: spacing.sm,
  },
  asterisk: {
    color: colors.authCoral,
    fontWeight: '700',
  },
  boxesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  box: {
    flex: 1,
    height: 50,
    borderRadius: radii.md - 2,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    backgroundColor: colors.white,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '500',
    color: colors.textCharcoal,
    paddingVertical: 0,
  },
  boxFocused: {
    borderColor: colors.darkButton,
    borderWidth: 1.5,
  },
  boxError: {
    borderColor: colors.error,
    borderWidth: 1.2,
  },
  errorText: {
    fontSize: 12.5,
    color: colors.error,
    marginTop: spacing.xs + 2,
  },
});

export default OtpInput;
