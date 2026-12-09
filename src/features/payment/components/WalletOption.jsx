import React from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';

function WalletBadgeIcon() {
  return (
    <View style={styles.walletIcon}>
      <View style={styles.walletFlap} />
      <View style={styles.walletClasp} />
    </View>
  );
}

const WalletOption = ({ balance = 40, enabled = false, onToggle }) => {
  return (
    <View style={styles.card}>
      <View style={styles.left}>
        <WalletBadgeIcon />
        <Text style={styles.title}>Qwikly Wallet</Text>
      </View>

      <View style={styles.right}>
        <Text style={styles.balance}>₹{balance}</Text>
        <Switch
          value={enabled}
          onValueChange={onToggle}
          trackColor={{ false: '#D6D6D6', true: '#10A352' }}
          thumbColor="#FFFFFF"
          ios_backgroundColor="#D6D6D6"
          accessibilityLabel="Toggle Qwikly Wallet balance"
        />
      </View>
    </View>
  );
};

export default WalletOption;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#F3EAE4',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  walletIcon: {
    width: 22,
    height: 17,
    borderWidth: 1.5,
    borderColor: '#2B2B2B',
    borderRadius: 3.5,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingRight: 2.5,
    position: 'relative',
  },
  walletFlap: {
    position: 'absolute',
    top: -3,
    left: 2,
    width: 14,
    height: 3,
    borderTopWidth: 1.3,
    borderLeftWidth: 1.3,
    borderColor: '#2B2B2B',
    borderTopLeftRadius: 2,
  },
  walletClasp: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#2B2B2B',
  },
  title: {
    fontSize: 14.5,
    fontWeight: '600',
    color: '#1F1F1F',
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  balance: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F1F1F',
  },
});
