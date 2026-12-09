import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '../../../components/ui/Button';
import { colors } from '../../../theme/colors';
import { shadows } from '../../../theme/shadows';
import { radii, spacing } from '../../../theme/spacing';
import { typography } from '../../../theme/typography';
import { PaginationDots } from './PaginationDots';

function ChevronRightIcon() {
  return <View style={styles.chevronRight} />;
}

/**
 * White rounded bottom panel shared across Onboarding 1, Onboarding 2, and Get Started.
 */
export function BottomPanel({
  currentIndex,
  isFinal,
  onSkip,
  onNext,
  onSelectDot,
  onGetStarted,
  onSignUp,
}) {
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, spacing.lg);

  return (
    <View
      style={[
        styles.panel,
        shadows.panel,
        { paddingBottom: bottomPadding },
      ]}
    >
      {isFinal ? (
        <View style={styles.finalContainer}>
          <Button
            title="Get Started"
            onPress={onGetStarted}
            rightIcon={<ChevronRightIcon />}
            style={styles.getStartedButton}
            accessibilityLabel="Get Started"
          />

          <View style={styles.signUpRow}>
            <Text style={styles.signUpPrompt}>Don&apos;t have an account? </Text>
            <Pressable
              onPress={onSignUp}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Sign Up"
            >
              <Text style={styles.signUpLink}>Sign Up</Text>
            </Pressable>
          </View>
        </View>
      ) : (
        <View style={styles.navRow}>
          <Pressable
            onPress={onSkip}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel="Skip onboarding"
            style={styles.sideActionLeft}
          >
            <Text style={styles.skipText}>Skip</Text>
          </Pressable>

          <PaginationDots
            total={2}
            activeIndex={currentIndex}
            onSelect={onSelectDot}
          />

          <Pressable
            onPress={onNext}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel="Next onboarding screen"
            style={styles.sideActionRight}
          >
            <Text style={styles.nextText}>Next</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.white,
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    paddingTop: spacing.xl,
    paddingHorizontal: spacing.xl,
  },
  navRow: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sideActionLeft: {
    minWidth: 56,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  sideActionRight: {
    minWidth: 56,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  skipText: {
    ...typography.button,
    fontSize: 15,
    fontWeight: '500',
    color: colors.textMuted,
  },
  nextText: {
    ...typography.button,
    fontSize: 15,
    fontWeight: '600',
    color: colors.primary,
  },
  finalContainer: {
    gap: spacing.lg,
  },
  getStartedButton: {
    width: '100%',
  },
  chevronRight: {
    width: 8,
    height: 8,
    marginLeft: 4,
    borderTopWidth: 2,
    borderRightWidth: 2,
    borderColor: colors.white,
    transform: [{ rotate: '45deg' }],
  },
  signUpRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: spacing.xs,
  },
  signUpPrompt: {
    ...typography.caption,
    color: colors.textPrimary,
  },
  signUpLink: {
    ...typography.link,
    color: colors.primary,
  },
});

export default BottomPanel;
