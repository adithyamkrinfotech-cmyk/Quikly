import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import AccessibleText from '../../profile/components/AccessibleText';

const STATUS_DESCRIPTIONS = {
  invite_sent: 'Invite sent',
  joined: 'Joined',
  waiting_first_order: 'Joined · Waiting for first order',
  qualified: 'First order qualified',
  rewarded: 'First order delivered',
  expired: 'Invite expired',
  ineligible: 'Not eligible',
};

function getInitials(name) {
  if (typeof name !== 'string' || !name.trim()) {
    return 'QU';
  }
  const parts = name
    .trim()
    .replace(/\./g, '')
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function formatSubtitle(item) {
  const baseText =
    item.statusText || STATUS_DESCRIPTIONS[item.status] || 'Invite update';
  if (item.dateLabel) {
    return `${baseText} · ${item.dateLabel}`;
  }
  return baseText;
}

function renderStatusControl({
  item,
  onRemind,
  isReminding,
  isReminded,
}) {
  if (
    item.status === 'rewarded' &&
    typeof item.rewardAmount === 'number' &&
    item.rewardAmount > 0
  ) {
    return (
      <View style={[styles.badge, styles.rewardedBadge]}>
        <AccessibleText style={styles.rewardedText}>
          + ₹{item.rewardAmount.toLocaleString('en-IN')}
        </AccessibleText>
      </View>
    );
  }

  if (item.status === 'qualified') {
    return (
      <View style={[styles.badge, styles.qualifiedBadge]}>
        <AccessibleText style={styles.qualifiedText}>Qualified</AccessibleText>
      </View>
    );
  }

  if (item.status === 'joined' || item.status === 'waiting_first_order') {
    return (
      <View style={[styles.badge, styles.pendingBadge]}>
        <AccessibleText style={styles.pendingText}>Pending</AccessibleText>
      </View>
    );
  }

  if (item.status === 'invite_sent') {
    if (isReminded) {
      return (
        <View style={[styles.badge, styles.neutralBadge]}>
          <AccessibleText style={styles.neutralText}>Reminded</AccessibleText>
        </View>
      );
    }

    return (
      <Pressable
        onPress={() => onRemind?.(item.id)}
        disabled={!item.canRemind || isReminding}
        style={({ pressed }) => [
          styles.remindButton,
          (!item.canRemind || isReminding) && styles.remindDisabled,
          pressed && item.canRemind && !isReminding && styles.remindPressed,
        ]}
        accessibilityRole="button"
        accessibilityLabel={`Send reminder to ${item.name}`}
      >
        {isReminding ? (
          <ActivityIndicator size="small" color="#FF5846" />
        ) : (
          <AccessibleText style={styles.remindText}>Remind</AccessibleText>
        )}
      </Pressable>
    );
  }

  const label = item.status === 'expired' ? 'Expired' : 'Ineligible';
  return (
    <View style={[styles.badge, styles.neutralBadge]}>
      <AccessibleText style={styles.neutralText}>{label}</AccessibleText>
    </View>
  );
}

const InviteList = ({
  activities,
  isLoading,
  error,
  onRemind,
  remindingIds = {},
  remindedIds = {},
}) => {
  if (isLoading && !activities) {
    return (
      <View style={styles.card}>
        <AccessibleText style={styles.emptyTitle}>
          Loading referral activity…
        </AccessibleText>
      </View>
    );
  }

  if (!activities) {
    return (
      <View style={styles.card}>
        <AccessibleText style={styles.emptyTitle}>
          Referral activity unavailable
        </AccessibleText>
        <AccessibleText style={styles.emptyBody}>
          {error ||
            'Connect the referral service to view invited friends and reward status.'}
        </AccessibleText>
      </View>
    );
  }

  if (activities.length === 0) {
    return (
      <View style={styles.card}>
        <AccessibleText style={styles.emptyTitle}>No referrals yet</AccessibleText>
        <AccessibleText style={styles.emptyBody}>
          Share your invite code with friends to track signups and earned wallet
          rewards here.
        </AccessibleText>
      </View>
    );
  }

  return (
    <View style={styles.card}>
      {activities.map((item, index) => (
        <View
          key={item.id}
          style={[styles.row, index === activities.length - 1 && styles.lastRow]}
        >
          <View style={styles.avatar}>
            <AccessibleText style={styles.avatarText}>
              {getInitials(item.name)}
            </AccessibleText>
          </View>

          <View style={styles.details}>
            <AccessibleText style={styles.name} numberOfLines={1}>
              {item.name}
            </AccessibleText>
            <AccessibleText style={styles.subtitle} numberOfLines={2}>
              {formatSubtitle(item)}
            </AccessibleText>
          </View>

          {renderStatusControl({
            item,
            onRemind,
            isReminding: Boolean(remindingIds[item.id]),
            isReminded: Boolean(remindedIds[item.id]),
          })}
        </View>
      ))}
    </View>
  );
};

export default InviteList;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F1E8E2',
    paddingHorizontal: 14,
    paddingVertical: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ECECEC',
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FF5846',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  avatarText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  details: {
    flex: 1,
    marginRight: 10,
  },
  name: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1F242B',
  },
  subtitle: {
    marginTop: 2,
    fontSize: 11,
    lineHeight: 15,
    color: '#687078',
  },
  badge: {
    minWidth: 66,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rewardedBadge: {
    backgroundColor: '#DDF3E6',
  },
  rewardedText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#1E7E48',
  },
  qualifiedBadge: {
    backgroundColor: '#E3F2FD',
  },
  qualifiedText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#1565C0',
  },
  pendingBadge: {
    backgroundColor: '#FCE6B8',
  },
  pendingText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#9A6300',
  },
  neutralBadge: {
    backgroundColor: '#F1F3F5',
  },
  neutralText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#687078',
  },
  remindButton: {
    minWidth: 66,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#D8DDE3',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  remindPressed: {
    backgroundColor: '#FFF5F3',
  },
  remindDisabled: {
    opacity: 0.6,
  },
  remindText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#30343A',
  },
  emptyTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#30343A',
    textAlign: 'center',
    marginTop: 10,
  },
  emptyBody: {
    fontSize: 11,
    lineHeight: 16,
    color: '#687078',
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 10,
  },
});
