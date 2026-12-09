import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Clipboard, Share } from 'react-native';
import {
  loadReferralInvites,
  loadReferralProgram,
  loadReferralStats,
  sendReferralReminder,
} from '../../../services/api/referral';
import { loadRewardsOverview } from '../../../services/api/rewards';
import { loadWalletOverview } from '../../../services/api/wallet';

const STATUS_ALIASES = {
  invite_sent: 'invite_sent',
  invited: 'invite_sent',
  sent: 'invite_sent',
  joined: 'joined',
  waiting_first_order: 'waiting_first_order',
  waiting_for_first_order: 'waiting_first_order',
  pending: 'waiting_first_order',
  qualified: 'qualified',
  rewarded: 'rewarded',
  credited: 'rewarded',
  completed: 'rewarded',
  expired: 'expired',
  ineligible: 'ineligible',
};

function normalizeStatus(rawStatus) {
  if (typeof rawStatus !== 'string') {
    return 'waiting_first_order';
  }
  const key = rawStatus.trim().toLowerCase().replace(/[\s-]+/g, '_');
  return STATUS_ALIASES[key] || 'waiting_first_order';
}

function normalizeInviteRecord(record) {
  if (!record || typeof record !== 'object') {
    return null;
  }
  const status = normalizeStatus(record.status);
  const confirmedReward =
    status === 'rewarded' &&
    record.rewardConfirmed !== false &&
    typeof record.rewardAmount === 'number' &&
    Number.isFinite(record.rewardAmount) &&
    record.rewardAmount > 0
      ? record.rewardAmount
      : null;

  return {
    id: record.id ?? `${record.name || 'invite'}-${record.dateLabel || ''}`,
    name:
      typeof record.name === 'string' && record.name.trim()
        ? record.name.trim()
        : 'Invited User',
    status,
    statusText:
      typeof record.statusText === 'string' && record.statusText.trim()
        ? record.statusText.trim()
        : null,
    dateLabel:
      typeof record.dateLabel === 'string' && record.dateLabel.trim()
        ? record.dateLabel.trim()
        : null,
    rewardAmount: confirmedReward,
    canRemind: Boolean(record.canRemind ?? status === 'invite_sent'),
  };
}

function buildShareMessage({ referralCode, friendDiscount, shareUrl }) {
  const discountPart =
    typeof friendDiscount === 'number' && Number.isFinite(friendDiscount)
      ? ` and get ₹${friendDiscount.toLocaleString('en-IN')} off your first order`
      : '';
  const linkPart =
    typeof shareUrl === 'string' && shareUrl.trim()
      ? `\n${shareUrl.trim()}`
      : '';

  return `Use my Qwikly invite code ${referralCode} when you sign up${discountPart}.${linkPart}`;
}

export function useReferral() {
  const [program, setProgram] = useState(null);
  const [stats, setStats] = useState(null);
  const [activities, setActivities] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [actionMessage, setActionMessage] = useState(null);
  const [actionError, setActionError] = useState(null);
  const [copied, setCopied] = useState(false);
  const [remindingIds, setRemindingIds] = useState({});
  const [remindedIds, setRemindedIds] = useState({});

  const copyTimerRef = useRef(null);
  const rewardedIdsRef = useRef(new Set());

  useEffect(
    () => () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    },
    [],
  );

  const syncWalletAndRewards = useCallback(async () => {
    await Promise.allSettled([loadWalletOverview(), loadRewardsOverview()]);
  }, []);

  const fetchReferralData = useCallback(
    async ({ refreshing = false } = {}) => {
      if (refreshing) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }
      setError(null);

      try {
        const [nextProgram, nextStats, nextInvites] = await Promise.all([
          loadReferralProgram(),
          loadReferralStats(),
          loadReferralInvites(),
        ]);

        const normalizedInvites = Array.isArray(nextInvites)
          ? nextInvites.map(normalizeInviteRecord).filter(Boolean)
          : [];

        const nextRewardedIds = new Set(
          normalizedInvites
            .filter(item => item.status === 'rewarded')
            .map(item => item.id),
        );
        const hasNewConfirmedReward = Array.from(nextRewardedIds).some(
          id => !rewardedIdsRef.current.has(id),
        );
        rewardedIdsRef.current = nextRewardedIds;

        setProgram(nextProgram || null);
        setStats(nextStats || null);
        setActivities(normalizedInvites);

        if (hasNewConfirmedReward) {
          syncWalletAndRewards();
        }
      } catch (requestError) {
        setProgram(null);
        setStats(null);
        setActivities(null);
        setError(
          requestError instanceof Error
            ? requestError.message
            : 'Referral data could not be loaded.',
        );
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    },
    [syncWalletAndRewards],
  );

  useEffect(() => {
    fetchReferralData();
  }, [fetchReferralData]);

  const refresh = useCallback(async () => {
    setActionError(null);
    await fetchReferralData({ refreshing: true });
    if (rewardedIdsRef.current.size > 0) {
      await syncWalletAndRewards();
    }
  }, [fetchReferralData, syncWalletAndRewards]);

  const referralCode =
    typeof program?.referralCode === 'string' && program.referralCode.trim()
      ? program.referralCode.trim()
      : null;

  const rewardConfig = useMemo(() => {
    const friendDiscount =
      typeof program?.friendDiscount === 'number' &&
      Number.isFinite(program.friendDiscount)
        ? program.friendDiscount
        : null;
    const referrerReward =
      typeof program?.referrerReward === 'number' &&
      Number.isFinite(program.referrerReward)
        ? program.referrerReward
        : null;
    const shareUrl =
      typeof program?.shareUrl === 'string' && program.shareUrl.trim()
        ? program.shareUrl.trim()
        : null;
    const minOrderAmount =
      typeof program?.minOrderAmount === 'number' &&
      Number.isFinite(program.minOrderAmount)
        ? program.minOrderAmount
        : null;

    return {
      friendDiscount,
      referrerReward,
      shareUrl,
      minOrderAmount,
    };
  }, [program]);

  const copyCode = useCallback(() => {
    setActionError(null);
    setActionMessage(null);

    if (!referralCode) {
      setActionError(
        'Invite code is unavailable until the referral service is connected.',
      );
      return false;
    }

    try {
      if (!Clipboard || typeof Clipboard.setString !== 'function') {
        throw new Error('Clipboard API is unavailable on this device.');
      }
      Clipboard.setString(referralCode);
      setCopied(true);
      setActionMessage(`Invite code ${referralCode} copied to clipboard.`);
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = setTimeout(() => {
        setCopied(false);
      }, 2500);
      return true;
    } catch (clipboardError) {
      setCopied(false);
      setActionError(
        clipboardError instanceof Error
          ? clipboardError.message
          : 'Could not copy invite code to clipboard.',
      );
      return false;
    }
  }, [referralCode]);

  const shareInvite = useCallback(async () => {
    setActionError(null);
    setActionMessage(null);

    if (!referralCode) {
      setActionError(
        'Invite code is unavailable to share until the referral service is connected.',
      );
      return null;
    }

    try {
      const message = buildShareMessage({
        referralCode,
        friendDiscount: rewardConfig.friendDiscount,
        shareUrl: rewardConfig.shareUrl,
      });
      const result = await Share.share({
        title: 'Join me on Qwikly',
        message,
        ...(rewardConfig.shareUrl ? { url: rewardConfig.shareUrl } : {}),
      });
      if (result.action === Share.sharedAction) {
        setActionMessage('Referral invitation shared.');
      }
      return result;
    } catch (shareError) {
      setActionError(
        shareError instanceof Error
          ? shareError.message
          : 'Could not share referral invitation.',
      );
      return null;
    }
  }, [referralCode, rewardConfig.friendDiscount, rewardConfig.shareUrl]);

  const remindInvite = useCallback(
    async inviteId => {
      if (!inviteId || remindingIds[inviteId] || remindedIds[inviteId]) {
        return false;
      }

      setActionError(null);
      setActionMessage(null);
      setRemindingIds(prev => ({ ...prev, [inviteId]: true }));

      try {
        await sendReferralReminder(inviteId);
        setRemindedIds(prev => ({ ...prev, [inviteId]: true }));
        setActionMessage('Reminder sent.');
        return true;
      } catch (remindError) {
        setActionError(
          remindError instanceof Error
            ? remindError.message
            : 'Could not send referral reminder.',
        );
        return false;
      } finally {
        setRemindingIds(prev => {
          const next = { ...prev };
          delete next[inviteId];
          return next;
        });
      }
    },
    [remindedIds, remindingIds],
  );

  return {
    referralCode,
    rewardConfig,
    stats: stats
      ? {
          invitedCount:
            typeof stats.invitedCount === 'number' ? stats.invitedCount : null,
          joinedCount:
            typeof stats.joinedCount === 'number' ? stats.joinedCount : null,
          earnedAmount:
            typeof stats.earnedAmount === 'number' ? stats.earnedAmount : null,
        }
      : { invitedCount: null, joinedCount: null, earnedAmount: null },
    activities,
    isLoading,
    isRefreshing,
    error,
    actionMessage,
    actionError,
    copied,
    remindingIds,
    remindedIds,
    refresh,
    copyCode,
    shareInvite,
    remindInvite,
  };
}
