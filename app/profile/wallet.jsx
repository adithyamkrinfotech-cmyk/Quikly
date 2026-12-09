import React from 'react';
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
import BalanceCard from '../../src/features/wallet/components/BalanceCard';
import TransactionRow from '../../src/features/wallet/components/TransactionRow';
import TxnFilter from '../../src/features/wallet/components/TxnFilter';
import { useWallet } from '../../src/features/wallet/hooks/useWallet';

function groupByMonth(transactions) {
  return transactions.reduce((groups, transaction) => {
    const date = new Date(transaction.occurredAt);
    const label = Number.isNaN(date.getTime())
      ? 'Date unavailable'
      : date.toLocaleDateString('en', { month: 'long', year: 'numeric' });
    const group = groups.find(item => item.label === label);
    if (group) {
      group.transactions.push(transaction);
    } else {
      groups.push({ label, transactions: [transaction] });
    }
    return groups;
  }, []);
}

const WalletScreen = ({ navigation }) => {
  const wallet = useWallet();
  const groups = wallet.transactions ? groupByMonth(wallet.transactions) : [];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FDEEE5" />
      <ProfileHeader title="Wallet" onBack={() => navigation?.goBack?.()} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <BalanceCard
          totalBalance={wallet.overview?.totalBalance}
          cashBalance={wallet.overview?.cashBalance}
          promoCredits={wallet.overview?.promoCredits}
        />

        <AccessibleText style={styles.sectionTitle}>
          Transactions
        </AccessibleText>
        <TxnFilter value={wallet.filter} onChange={wallet.selectFilter} />

        {wallet.isLoading ? (
          <ServiceNotice loading />
        ) : wallet.error ? (
          <ServiceNotice message={wallet.error} onRetry={wallet.refresh} />
        ) : groups.length === 0 ? (
          <View style={styles.emptyState}>
            <AccessibleText style={styles.emptyText}>
              No transactions to display.
            </AccessibleText>
          </View>
        ) : (
          groups.map(group => (
            <View key={group.label} style={styles.monthGroup}>
              <AccessibleText style={styles.monthTitle}>
                {group.label}
              </AccessibleText>
              <View style={styles.transactionCard}>
                {group.transactions.map(transaction => (
                  <TransactionRow
                    key={transaction.id}
                    title={transaction.title}
                    reference={transaction.reference}
                    date={transaction.displayDate}
                    amount={transaction.amount}
                  />
                ))}
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default WalletScreen;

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
  sectionTitle: {
    marginTop: 12,
    marginBottom: 7,
    fontSize: 10,
    fontWeight: '500',
    color: '#39434A',
  },
  emptyState: {
    minHeight: 58,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 9,
  },
  emptyText: {
    fontSize: 9,
    color: '#6A737A',
  },
  monthGroup: {
    marginBottom: 10,
  },
  monthTitle: {
    marginBottom: 6,
    fontSize: 9,
    color: '#39434A',
  },
  transactionCard: {
    paddingHorizontal: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 9,
  },
});