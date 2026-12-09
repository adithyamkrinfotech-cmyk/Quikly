import React from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../../../theme/colors';
import { spacing } from '../../../theme/spacing';

/**
 * Terms of Use and Privacy Policy consent checkbox matching the Figma Sign Up screen.
 */
export function TermsCheckbox({
  checked,
  onToggle,
  onPressTerms,
  onPressPrivacy,
}) {
  const handleTermsPress = () => {
    if (onPressTerms) {
      onPressTerms();
      return;
    }
    Alert.alert(
      'Terms of Use',
      'By using Qwikly, you agree to provide accurate delivery details and comply with local order and payment terms.',
    );
  };

  const handlePrivacyPress = () => {
    if (onPressPrivacy) {
      onPressPrivacy();
      return;
    }
    Alert.alert(
      'Privacy Policy',
      'Qwikly collects your name, phone number, and delivery location solely to process and deliver your orders.',
    );
  };

  return (
    <View style={styles.row}>
      <Pressable
        onPress={onToggle}
        hitSlop={8}
        accessibilityRole="checkbox"
        accessibilityState={{ checked }}
        accessibilityLabel="Accept Terms of Use and Privacy Policy"
        style={[styles.box, checked && styles.boxChecked]}
      >
        {checked ? <View style={styles.checkMark} /> : null}
      </Pressable>

      <Text style={styles.label}>
        By creating an account, you are agreeing with the{' '}
        <Text
          onPress={handleTermsPress}
          accessibilityRole="link"
          accessibilityLabel="Terms of Use"
          style={styles.linkText}
        >
          Terms of Use
        </Text>{' '}
        and{' '}
        <Text
          onPress={handlePrivacyPress}
          accessibilityRole="link"
          accessibilityLabel="Privacy Policy"
          style={styles.linkText}
        >
          Privacy Policy
        </Text>
        .<Text style={styles.asterisk}> *</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm + 2,
  },
  box: {
    width: 18,
    height: 18,
    marginTop: 2,
    borderRadius: 4,
    borderWidth: 1.4,
    borderColor: colors.inputBorder,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxChecked: {
    backgroundColor: colors.darkButton,
    borderColor: colors.darkButton,
  },
  checkMark: {
    width: 9,
    height: 5,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: colors.white,
    marginTop: -2,
    transform: [{ rotate: '-45deg' }],
  },
  label: {
    flex: 1,
    fontSize: 12.5,
    lineHeight: 18,
    color: colors.textSecondary,
  },
  linkText: {
    color: colors.textCharcoal,
    fontWeight: '600',
  },
  asterisk: {
    color: colors.authCoral,
    fontWeight: '700',
  },
});

export default TermsCheckbox;
