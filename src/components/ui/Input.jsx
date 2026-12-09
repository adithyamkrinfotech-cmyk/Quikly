import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from '../../theme/colors';
import { radii, spacing } from '../../theme/spacing';
import { useAuthSheetScroll } from './BottomSheet';

/**
 * Controlled rounded input field with optional label, red asterisk, inline right slot, and error state.
 */
export function Input({
  label,
  required = false,
  value,
  onChangeText,
  placeholder,
  error,
  rightAccessory = null,
  leftAccessory = null,
  containerStyle,
  inputStyle,
  onFocus,
  ...textInputProps
}) {
  const { notifyInputFocus } = useAuthSheetScroll();

  return (
    <View style={[styles.wrapper, containerStyle]}>
      {label ? (
        <Text style={styles.label}>
          {label}
          {required ? <Text style={styles.asterisk}> *</Text> : null}
        </Text>
      ) : null}

      <View
        style={[
          styles.inputBox,
          error ? styles.inputBoxError : null,
        ]}
      >
        {leftAccessory ? (
          <View style={styles.leftAccessory}>{leftAccessory}</View>
        ) : null}

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          style={[styles.input, inputStyle]}
          onFocus={event => {
            notifyInputFocus();
            onFocus?.(event);
          }}
          {...textInputProps}
        />

        {rightAccessory ? (
          <View style={styles.rightAccessory}>{rightAccessory}</View>
        ) : null}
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
    marginBottom: spacing.xs + 2,
  },
  asterisk: {
    color: colors.primary,
    fontWeight: '700',
  },
  inputBox: {
    minHeight: 48,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md + 2,
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputBoxError: {
    borderColor: colors.error,
  },
  leftAccessory: {
    marginRight: spacing.sm,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: colors.textCharcoal,
    paddingVertical: spacing.sm + 2,
  },
  rightAccessory: {
    marginLeft: spacing.sm,
  },
  errorText: {
    fontSize: 12,
    color: colors.error,
    marginTop: spacing.xs,
  },
});

export default Input;
