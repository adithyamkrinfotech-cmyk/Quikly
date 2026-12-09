import { IntegrationUnavailableError } from './IntegrationUnavailableError';

export async function loadRewardsOverview() {
  throw new IntegrationUnavailableError('Rewards');
}

export async function loadLoyaltyOverview() {
  throw new IntegrationUnavailableError('Loyalty');
}

export async function loadRewardCatalog() {
  throw new IntegrationUnavailableError('Reward catalogue');
}

export async function loadLoyaltyActivity() {
  throw new IntegrationUnavailableError('Loyalty activity');
}

export async function redeemReward() {
  throw new IntegrationUnavailableError('Reward redemption');
}
