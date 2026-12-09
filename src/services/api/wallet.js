import { IntegrationUnavailableError } from './IntegrationUnavailableError';

export async function loadWalletOverview() {
  throw new IntegrationUnavailableError('Wallet');
}

export async function loadWalletTransactions() {
  throw new IntegrationUnavailableError('Wallet transaction history');
}
