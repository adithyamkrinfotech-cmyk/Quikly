import React, { useState } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AccessibleText from '../../src/features/profile/components/AccessibleText';
import ProfileHeader from '../../src/features/profile/components/ProfileHeader';
import ServiceNotice from '../../src/features/profile/components/ServiceNotice';
import TierProgress from '../../src/features/rewards/components/TierProgress';
import TierSelector from '../../src/features/rewards/components/TierSelector';
import { useRewards } from '../../src/features/rewards/hooks/useRewards';

const LoyaltyScreen = ({ navigation }) => {
  const [previewTier, setPreviewTier] = useState(null);
  const rewards = useRewards();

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
      >
        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <AccessibleText style={styles.summaryTitle}>
              Your points
            </AccessibleText>
            <View style={styles.tierBadge}>
              <AccessibleText style={styles.tierBadgeText}>
                {rewards.loyalty?.tier
                  ? `${rewards.loyalty.tier} member`
                  : 'Tier unavailable'}
              </AccessibleText>
            </View>
          </View>
          <AccessibleText style={styles.points}>
            {typeof rewards.loyalty?.points === 'number'
              ? rewards.loyalty.points.toLocaleString('en-IN')
              : '—'}
            <AccessibleText style={styles.pointsLabel}> points</AccessibleText>
          </AccessibleText>
          <TierProgress
            progress={rewards.loyalty?.progress}
            caption={
              typeof rewards.loyalty?.pointsToNextTier === 'number' &&
              rewards.loyalty?.nextTier
                ? `Earn ${rewards.loyalty.pointsToNextTier.toLocaleString(
                    'en-IN',
                  )} more points to reach ${rewards.loyalty.nextTier}.`
                : 'Progress unavailable until loyalty rules are connected.'
            }
          />
          <AccessibleText style={styles.expiryText}>
            {rewards.loyalty?.expiryNotice ||
              'Points expiry rules are unavailable.'}
          </AccessibleText>
        </View>

        {rewards.isLoading ? (
          <ServiceNotice loading />
        ) : rewards.error ? (
          <ServiceNotice
            message={rewards.error}
            onRetry={rewards.refresh}
          />
        ) : null}

        <AccessibleText style={styles.sectionTitle}>
          Membership Tiers
        </AccessibleText>
        <TierSelector value={previewTier} onChange={setPreviewTier} />
        <View style={styles.informationCard}>
          <AccessibleText style={styles.currentTier}>
            {rewards.loyalty?.tier
              ? `${rewards.loyalty.tier} · Current Tier`
              : 'Current tier unavailable'}
          </AccessibleText>
          <AccessibleText style={styles.tierRange}>
            {previewTier
              ? `Previewing ${previewTier}; membership is not changed by this selection.`
              : 'Select a tier to preview its configured benefits.'}
          </AccessibleText>
          <AccessibleText style={styles.benefit}>
            Tier requirements and benefits are unavailable until loyalty rules
            are connected.
          </AccessibleText>
        </View>

        <AccessibleText style={styles.sectionTitle}>
          Redeem Points
        </AccessibleText>
        <View style={styles.informationCard}>
          <AccessibleText style={styles.benefit}>
            Available rewards cannot be loaded until the rewards service is
            connected. No points have been redeemed.
          </AccessibleText>
        </View>

        <AccessibleText style={styles.sectionTitle}>
          Recent Activity
        </AccessibleText>
        <View style={styles.informationCard}>
          <AccessibleText style={styles.benefit}>
            Loyalty activity is unavailable until the loyalty service is
            connected.
          </AccessibleText>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default LoyaltyScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FDEEE5',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 10,
    paddingTop: 1,
    paddingBottom: 16,
  },
  summaryCard: {
    backgroundColor: '#FF5846',
    borderRadius: 9,
    padding: 10,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  summaryTitle: {
    fontSize: 9,
    color: '#FFFFFF',
  },
  tierBadge: {
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 9,
    backgroundColor: '#F6C84B',
  },
  tierBadgeText: {
    fontSize: 7,
    color: '#FFFFFF',
  },
  points: {
    marginTop: 7,
    fontSize: 22,
    lineHeight: 27,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  pointsLabel: {
    fontSize: 9,
    fontWeight: '400',
    color: '#FFFFFF',
  },
  expiryText: {
    marginTop: 8,
    fontSize: 7,
    color: '#FFFFFF',
  },
  sectionTitle: {
    marginTop: 12,
    marginBottom: 7,
    fontSize: 9,
    fontWeight: '500',
    color: '#39434A',
  },
  informationCard: {
    marginTop: 7,
    padding: 10,
    borderRadius: 9,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F1E8E2',
  },
  currentTier: {
    fontSize: 9,
    fontWeight: '600',
    color: '#30343A',
  },
  tierRange: {
    marginTop: 4,
    fontSize: 7,
    color: '#687078',
  },
  benefit: {
    marginTop: 5,
    fontSize: 8,
    lineHeight: 12,
    color: '#39434A',
  },
});
