import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  loadWalletOverview,
  loadWalletTransactions,
} from '../../../services/api/wallet';

const VALID_FILTERS = ['all', 'credits', 'debits'];

export function useWallet() {
  const [overview, setOverview] = useState(null);
  const [transactions, setTransactions] = useState(null);
  const [filter, setFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [nextOverview, nextTransactions] = await Promise.all([
        loadWalletOverview(),
        loadWalletTransactions(),
      ]);
      setOverview(nextOverview);
      setTransactions(nextTransactions);
    } catch (requestError) {
      setOverview(null);
      setTransactions(null);
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'Wallet data could not be loaded.',
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const selectFilter = useCallback(value => {
    if (!VALID_FILTERS.includes(value)) {
      throw new Error(`Unknown wallet transaction filter: ${value}`);
    }
    setFilter(value);
  }, []);

  const filteredTransactions = useMemo(() => {
    if (!transactions) {
      return null;
    }
    if (filter === 'credits') {
      return transactions.filter(transaction => transaction.amount > 0);
    }
    if (filter === 'debits') {
      return transactions.filter(transaction => transaction.amount < 0);
    }
    return transactions;
  }, [filter, transactions]);

  return {
    overview,
    transactions: filteredTransactions,
    filter,
    selectFilter,
    isLoading,
    error,
    refresh,
  };
}