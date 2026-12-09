import React from 'react';
import { ScrollView, StatusBar, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AccessibleText from '../../src/features/profile/components/AccessibleText';
import ProfileHeader from '../../src/features/profile/components/ProfileHeader';
import ServiceNotice from '../../src/features/profile/components/ServiceNotice';
import EarnList from '../../src/features/rewards/components/EarnList';
import PointsCard from '../../src/features/rewards/components/PointsCard';
import { useRewards } from '../../src/features/rewards/hooks/useRewards';
import BalanceCard from '../../src/features/wallet/components/BalanceCard';
import { useWallet } from '../../src/features/wallet/hooks/useWallet';

const RewardsScreen = ({ navigation }) => {
  const wallet = useWallet();
  const rewards = useRewards();

  const refresh = () => {
    wallet.refresh();
    rewards.refresh();
  };
  const serviceError =
    wallet.error || rewards.error || 'Rewards data is unavailable.';

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FDEEE5" />
      <ProfileHeader title="Rewards" onBack={() => navigation?.goBack?.()} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <BalanceCard
          compact
          totalBalance={wallet.overview?.totalBalance}
          cashBalance={wallet.overview?.cashBalance}
          promoCredits={wallet.overview?.promoCredits}
        />
        <PointsCard
          points={rewards.loyalty?.points}
          tier={rewards.loyalty?.tier}
          remaining={rewards.loyalty?.pointsToNextTier}
          nextTier={rewards.loyalty?.nextTier}
        />
        <EarnList rules={rewards.overview?.earningRules} />
        {(wallet.isLoading || rewards.isLoading) && (
          <ServiceNotice loading />
        )}
        {!wallet.isLoading && !rewards.isLoading && (
          <ServiceNotice message={serviceError} onRetry={refresh} />
        )}
        {rewards.redemptionError ? (
          <AccessibleText accessibilityRole="alert" style={styles.error}>
            {rewards.redemptionError}
          </AccessibleText>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
};

export default RewardsScreen;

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
    gap: 9,
  },
  error: {
    fontSize: 9,
    color: '#B3261E',
  },
});