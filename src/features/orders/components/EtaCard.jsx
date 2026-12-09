import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { getOrderCategory, normalizeOrderMode } from '../hooks/useOrders';

const EtaCard = ({
  dateTimeLabel,
  orderCode,
  etaText,
  etaMinutes,
  mode,
  status,
  isStale = false,
}) => {
  const isPickup = normalizeOrderMode(mode) === 'pickup';
  const isOngoing = !status || getOrderCategory(status) === 'ongoing';
  const showEtaInsteadOfMode = !isPickup && isOngoing;

  const resolvedEta =
    typeof etaText === 'string' && etaText.trim()
      ? etaText.trim()
      : typeof etaMinutes === 'number' && Number.isFinite(etaMinutes)
      ? `${etaMinutes} Mins`
      : 'Unavailable';

  return (
    <View style={styles.card}>
      <View style={styles.leftCol}>
        <Text style={styles.dateText} numberOfLines={1}>
          {dateTimeLabel || 'Order date unavailable'}
        </Text>
        <Text style={styles.orderIdText} numberOfLines={1}>
          {orderCode || '—'}
        </Text>
      </View>

      <View style={styles.rightCol}>
        <Text style={styles.rightLabel}>
          {showEtaInsteadOfMode ? 'ETA' : 'Order Mode'}
        </Text>
        <Text style={styles.rightValue}>
          {showEtaInsteadOfMode
            ? resolvedEta
            : isPickup
            ? 'Pick Up'
            : 'Delivery'}
        </Text>
        {showEtaInsteadOfMode && isStale ? (
          <Text style={styles.staleLabel}>ETA updating…</Text>
        ) : null}
      </View>
    </View>
  );
};

export default EtaCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#F1E8E2',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  leftCol: {
    flex: 1,
  },
  dateText: {
    fontSize: 11,
    color: '#687078',
  },
  orderIdText: {
    marginTop: 4,
    fontSize: 14,
    fontWeight: '700',
    color: '#1F242B',
  },
  rightCol: {
    alignItems: 'flex-end',
  },
  rightLabel: {
    fontSize: 11,
    color: '#687078',
  },
  rightValue: {
    marginTop: 4,
    fontSize: 14,
    fontWeight: '700',
    color: '#FF5846',
  },
  staleLabel: {
    marginTop: 2,
    fontSize: 9,
    color: '#8A929A',
  },
});
