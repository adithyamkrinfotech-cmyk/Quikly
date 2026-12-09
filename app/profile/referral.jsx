import React from 'react';
import {
  Pressable,
  RefreshControl,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AccessibleText from '../../src/features/profile/components/AccessibleText';
import ProfileHeader from '../../src/features/profile/components/ProfileHeader';
import ServiceNotice from '../../src/features/profile/components/ServiceNotice';
import InviteList from '../../src/features/rewards/components/InviteList';
import ReferralSteps from '../../src/features/rewards/components/ReferralSteps';
import { useReferral } from '../../src/features/rewards/hooks/useReferral';

function formatCurrencyValue(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return '₹—';
  }
  return `₹${value.toLocaleString('en-IN')}`;
}

function formatCountValue(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return '—';
  }
  return value.toLocaleString('en-IN');
}

const ReferralScreen = ({ navigation }) => {
  const referral = useReferral();

  const friendAmountLabel = formatCurrencyValue(
    referral.rewardConfig.friendDiscount,
  );
  const referrerAmountLabel = formatCurrencyValue(
    referral.rewardConfig.referrerReward,
  );
  const hasCode = Boolean(referral.referralCode);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FDEEE5" />
      <ProfileHeader
        title="Loyalty points"
        onBack={() => navigation?.goBack?.()}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={referral.isRefreshing}
            onRefresh={referral.refresh}
            colors={['#FF5846']}
            tintColor="#FF5846"
          />
        }
      >
        <View style={styles.bannerCard}>
          <AccessibleText style={styles.bannerTitle}>
            Give {friendAmountLabel}, get {referrerAmountLabel}
          </AccessibleText>
          <AccessibleText style={styles.bannerDescription}>
            Your friend gets {friendAmountLabel} off their first order. You get{' '}
            {referrerAmountLabel} in your wallet once it&apos;s delivered.
          </AccessibleText>
        </View>

        <View style={styles.inviteCard}>
          <View style={styles.inviteHeader}>
            <AccessibleText style={styles.inviteLabel}>
              Your invite code
            </AccessibleText>
            <Pressable
              onPress={referral.shareInvite}
              disabled={!hasCode}
              hitSlop={8}
              style={({ pressed }) => [
                styles.shareButton,
                !hasCode && styles.shareButtonDisabled,
                pressed && hasCode && styles.shareButtonPressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel="Share referral invitation"
              accessibilityState={{ disabled: !hasCode }}
            >
              <AccessibleText
                style={[
                  styles.shareButtonText,
                  !hasCode && styles.shareButtonTextDisabled,
                ]}
              >
                Share
              </AccessibleText>
            </Pressable>
          </View>

          <View style={styles.codeBox}>
            <AccessibleText
              selectable={hasCode}
              style={[styles.codeText, !hasCode && styles.codePlaceholder]}
              numberOfLines={1}
            >
              {referral.referralCode || 'Unavailable'}
            </AccessibleText>
            <Pressable
              onPress={referral.copyCode}
              disabled={!hasCode}
              style={({ pressed }) => [
                styles.copyButton,
                !hasCode && styles.copyButtonDisabled,
                pressed && hasCode && styles.copyButtonPressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel="Copy invite code"
              accessibilityState={{ disabled: !hasCode }}
            >
              <AccessibleText style={styles.copyButtonText}>
                {referral.copied ? 'Copied' : 'Copy'}
              </AccessibleText>
            </Pressable>
          </View>

          {referral.actionMessage ? (
            <AccessibleText
              accessibilityLiveRegion="polite"
              style={styles.feedbackSuccess}
            >
              {referral.actionMessage}
            </AccessibleText>
          ) : null}

          {referral.actionError ? (
            <AccessibleText
              accessibilityRole="alert"
              style={styles.feedbackError}
            >
              {referral.actionError}
            </AccessibleText>
          ) : null}
        </View>

        <ReferralSteps
          friendDiscount={referral.rewardConfig.friendDiscount}
          referrerReward={referral.rewardConfig.referrerReward}
          minOrderAmount={referral.rewardConfig.minOrderAmount}
        />

        <View style={styles.progressSection}>
          <AccessibleText style={styles.sectionTitle}>
            Your Progress
          </AccessibleText>
          <View style={styles.progressGrid}>
            <View style={styles.statCard}>
              <AccessibleText style={styles.statValue}>
                {formatCountValue(referral.stats.invitedCount)}
              </AccessibleText>
              <AccessibleText style={styles.statLabel}>Invited</AccessibleText>
            </View>
            <View style={styles.statCard}>
              <AccessibleText style={styles.statValue}>
                {formatCountValue(referral.stats.joinedCount)}
              </AccessibleText>
              <AccessibleText style={styles.statLabel}>Joined</AccessibleText>
            </View>
            <View style={styles.statCard}>
              <AccessibleText style={styles.statValue}>
                {formatCurrencyValue(referral.stats.earnedAmount)}
              </AccessibleText>
              <AccessibleText style={styles.statLabel}>Earned</AccessibleText>
            </View>
          </View>
        </View>

        <InviteList
          activities={referral.activities}
          isLoading={referral.isLoading}
          error={referral.error}
          onRemind={referral.remindInvite}
          remindingIds={referral.remindingIds}
          remindedIds={referral.remindedIds}
        />

        {referral.isLoading ? (
          <ServiceNotice loading />
        ) : referral.error ? (
          <ServiceNotice message={referral.error} onRetry={referral.refresh} />
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
};

export default ReferralScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FDEEE5',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 14,
    paddingTop: 2,
    paddingBottom: 24,
    gap: 12,
  },
  bannerCard: {
    backgroundColor: '#FF5846',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 15,
  },
  bannerTitle: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  bannerDescription: {
    marginTop: 6,
    fontSize: 11,
    lineHeight: 16,
    color: 'rgba(255, 255, 255, 0.94)',
  },
  inviteCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F1E8E2',
    padding: 12,
  },
  inviteHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  inviteLabel: {
    fontSize: 12,
    color: '#687078',
  },
  shareButton: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: '#FFF0EE',
  },
  shareButtonPressed: {
    backgroundColor: '#FDE0DC',
  },
  shareButtonDisabled: {
    backgroundColor: '#F4F5F6',
  },
  shareButtonText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FF5846',
  },
  shareButtonTextDisabled: {
    color: '#9BA1A6',
  },
  codeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#699B7B',
    borderRadius: 8,
    paddingLeft: 14,
    paddingRight: 8,
    paddingVertical: 7,
  },
  codeText: {
    flex: 1,
    marginRight: 10,
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: '#1F242B',
  },
  codePlaceholder: {
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0,
    color: '#8A929A',
  },
  copyButton: {
    backgroundColor: '#FF5846',
    borderRadius: 6,
    paddingHorizontal: 16,
    paddingVertical: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  copyButtonPressed: {
    backgroundColor: '#E84A39',
  },
  copyButtonDisabled: {
    backgroundColor: '#F5ABA3',
  },
  copyButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  feedbackSuccess: {
    marginTop: 8,
    fontSize: 11,
    color: '#1E7E48',
  },
  feedbackError: {
    marginTop: 8,
    fontSize: 11,
    color: '#B3261E',
  },
  progressSection: {
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F242B',
    marginBottom: 8,
  },
  progressGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F1E8E2',
    paddingVertical: 14,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '700',
    color: '#1F242B',
  },
  statLabel: {
    marginTop: 4,
    fontSize: 11,
    color: '#687078',
  },
});
