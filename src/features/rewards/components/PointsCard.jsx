import React from 'react';
import { StyleSheet, View } from 'react-native';
import AccessibleText from '../../profile/components/AccessibleText';

const PointsCard = ({ points, tier, remaining, nextTier, expiryNotice }) => (
  <View style={styles.card}>
    <View style={styles.header}>
      <AccessibleText style={styles.title}>Loyalty points</AccessibleText>
      <View style={styles.badge}>
        <AccessibleText style={styles.badgeText}>
          {tier ? `${tier} member` : 'Tier unavailable'}
        </AccessibleText>
      </View>
    </View>
    <AccessibleText style={styles.points}>
      {typeof points === 'number' ? points.toLocaleString('en-IN') : '—'}
      <AccessibleText style={styles.pointsLabel}> points</AccessibleText>
    </AccessibleText>
    <View style={styles.progressTrack}>
      <View style={styles.progressFill} />
    </View>
    <AccessibleText style={styles.progressText}>
      {typeof remaining === 'number' && nextTier
        ? `${remaining.toLocaleString('en-IN')} more points to reach ${nextTier}`
        : 'Progress unavailable until loyalty rules are connected.'}
    </AccessibleText>
    {expiryNotice ? (
      <AccessibleText style={styles.expiryText}>{expiryNotice}</AccessibleText>
    ) : null}
  </View>
);

export default PointsCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 9,
    padding: 10,
    borderWidth: 1,
    borderColor: '#F1E8E2',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 9,
    color: '#66717A',
  },
  badge: {
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 9,
    backgroundColor: '#F6C84B',
  },
  badgeText: {
    fontSize: 7,
    color: '#FFFFFF',
  },
  points: {
    marginTop: 7,
    fontSize: 21,
    lineHeight: 26,
    fontWeight: '700',
    color: '#18233D',
  },
  pointsLabel: {
    fontSize: 9,
    fontWeight: '400',
    color: '#7B8389',
  },
  progressTrack: {
    height: 5,
    borderRadius: 3,
    marginTop: 8,
    backgroundColor: '#EFEFEF',
  },
  progressFill: {
    width: 0,
    height: '100%',
    borderRadius: 3,
    backgroundColor: '#F6C84B',
  },
  progressText: {
    marginTop: 5,
    fontSize: 7,
    color: '#67727A',
  },
  expiryText: {
    marginTop: 7,
    fontSize: 7,
    color: '#67727A',
  },
});