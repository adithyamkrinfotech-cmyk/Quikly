import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { AppIcon } from '../../../components/ui/Badge';
import { useAuthSheetScroll } from '../../../components/ui/BottomSheet';
import { colors } from '../../../theme/colors';
import { radii, spacing } from '../../../theme/spacing';

/**
 * Controlled Email ID / Phone Number input field for Login states.
 */
export function PhoneField({
  value,
  onChangeText,
  infoMessage = '',
  errorMessage = '',
  errorType = null,
  onPressRegisterNow,
  editable = true,
}) {
  const hasError = Boolean(errorMessage);
  const { notifyInputFocus } = useAuthSheetScroll();

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>
        Email ID / Phone Number <Text style={styles.asterisk}>*</Text>
      </Text>

      <View style={[styles.inputBox, hasError && styles.inputBoxError]}>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder="Enter Email or Phone Number"
          placeholderTextColor={colors.textSecondary}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
          returnKeyType="done"
          editable={editable}
          onFocus={notifyInputFocus}
          accessibilityLabel="Email ID / Phone Number"
          style={styles.input}
        />
      </View>

      {hasError ? (
        <Text style={styles.errorText}>
          {errorMessage}
          {errorType === 'not_found' ? (
            <>
              {' '}
              <Text
                onPress={onPressRegisterNow}
                accessibilityRole="link"
                accessibilityLabel="Click here to Register Now"
                style={styles.registerInlineLink}
              >
                Click here to Register Now
              </Text>
            </>
          ) : null}
        </Text>
      ) : infoMessage ? (
        <View style={styles.infoBanner}>
          <AppIcon name="info" size={16} color={colors.textCharcoal} />
          <Text style={styles.infoBannerText}>{infoMessage}</Text>
        </View>
      ) : null}
    </View>
  );
}

/**
 * Sign Up Phone Number input with +91 country code, Verify action, and verified green check.
 */
export function PhoneNumberInput({
  value,
  onChangeText,
  onPressVerify,
  canVerify = false,
  isVerifying = false,
  isVerified = false,
  errorMessage = '',
  editable = true,
}) {
  const hasError = Boolean(errorMessage);
  const hasDigits = value.length > 0;
  const { notifyInputFocus } = useAuthSheetScroll();

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>
        Phone Number <Text style={styles.asterisk}>*</Text>
      </Text>

      <View style={[styles.inputBox, hasError && styles.inputBoxError]}>
        <View style={styles.prefixWrap}>
          <Text
            style={[
              styles.prefixText,
              hasDigits ? styles.prefixActive : styles.prefixMuted,
            ]}
          >
            +91
          </Text>
        </View>

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder="Enter phone number here"
          placeholderTextColor="#9CA3AF"
          keyboardType="number-pad"
          maxLength={10}
          returnKeyType="done"
          editable={editable && !isVerified && !isVerifying}
          onFocus={notifyInputFocus}
          accessibilityLabel="Phone Number"
          style={styles.input}
        />

        <View style={styles.rightSlot}>
          {isVerified ? (
            <View accessibilityLabel="Phone verified">
              <AppIcon name="checkCircle" size={20} color={colors.success} />
            </View>
          ) : (
            <Pressable
              onPress={onPressVerify}
              disabled={!canVerify || isVerifying}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Verify phone number"
            >
              {isVerifying ? (
                <ActivityIndicator size="small" color={colors.authCoral} />
              ) : (
                <Text
                  style={[
                    styles.verifyText,
                    canVerify ? styles.verifyActive : styles.verifyDisabled,
                  ]}
                >
                  Verify
                </Text>
              )}
            </Pressable>
          )}
        </View>
      </View>

      {hasError ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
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
    marginBottom: spacing.xs + 2,
  },
  asterisk: {
    color: colors.authCoral,
    fontWeight: '700',
  },
  inputBox: {
    height: 48,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    borderRadius: radii.md - 2,
    paddingHorizontal: spacing.md + 2,
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputBoxError: {
    borderColor: colors.error,
    borderWidth: 1.2,
  },
  prefixWrap: {
    flexShrink: 0,
    paddingRight: spacing.sm + 2,
    marginRight: spacing.sm + 2,
    borderRightWidth: 1,
    borderRightColor: colors.inputBorder,
    justifyContent: 'center',
  },
  prefixText: {
    fontSize: 15,
    fontWeight: '500',
  },
  prefixMuted: {
    color: '#9CA3AF',
  },
  prefixActive: {
    color: colors.textCharcoal,
    fontWeight: '600',
  },
  input: {
    flex: 1,
    minWidth: 0,
    fontSize: 15,
    color: colors.textCharcoal,
    paddingVertical: 0,
  },
  rightSlot: {
    flexShrink: 0,
    marginLeft: spacing.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  verifyText: {
    fontSize: 13.5,
    fontWeight: '600',
  },
  verifyDisabled: {
    color: '#A1A6AE',
  },
  verifyActive: {
    color: colors.textCharcoal,
  },
  infoBanner: {
    marginTop: spacing.sm + 2,
    backgroundColor: '#F3F6FA',
    borderRadius: radii.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  infoBannerText: {
    flex: 1,
    fontSize: 12.5,
    lineHeight: 17,
    color: colors.textCharcoal,
  },
  errorText: {
    fontSize: 12.5,
    lineHeight: 18,
    color: colors.error,
    marginTop: spacing.xs + 2,
  },
  registerInlineLink: {
    color: colors.textCharcoal,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});

export default PhoneField;
