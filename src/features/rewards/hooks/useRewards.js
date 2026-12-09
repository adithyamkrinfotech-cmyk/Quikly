import { useCallback, useEffect, useState } from 'react';
import {
  loadLoyaltyActivity,
  loadLoyaltyOverview,
  loadRewardCatalog,
  loadRewardsOverview,
  redeemReward as submitRewardRedemption,
} from '../../../services/api/rewards';

export function useRewards() {
  const [overview, setOverview] = useState(null);
  const [loyalty, setLoyalty] = useState(null);
  const [catalog, setCatalog] = useState(null);
  const [activity, setActivity] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [redemptionError, setRedemptionError] = useState(null);

  const refresh = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [nextOverview, nextLoyalty, nextCatalog, nextActivity] =
        await Promise.all([
          loadRewardsOverview(),
          loadLoyaltyOverview(),
          loadRewardCatalog(),
          loadLoyaltyActivity(),
        ]);
      setOverview(nextOverview);
      setLoyalty(nextLoyalty);
      setCatalog(nextCatalog);
      setActivity(nextActivity);
    } catch (requestError) {
      setOverview(null);
      setLoyalty(null);
      setCatalog(null);
      setActivity(null);
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'Rewards data could not be loaded.',
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const redeem = useCallback(async rewardId => {
    setRedemptionError(null);
    try {
      return await submitRewardRedemption(rewardId);
    } catch (requestError) {
      setRedemptionError(
        requestError instanceof Error
          ? requestError.message
          : 'Reward redemption could not be completed.',
      );
      throw requestError;
    }
  }, []);

  return {
    overview,
    loyalty,
    catalog,
    activity,
    isLoading,
    error,
    redemptionError,
    refresh,
    redeem,
  };
}