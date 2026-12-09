import React from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  canReorderOrder,
  canTrackOrder,
  getOrderStatusBadge,
  normalizeOrderMode,
} from '../hooks/useOrders';

function formatMoney(amount) {
  if (typeof amount !== 'number' || !Number.isFinite(amount)) {
    return '₹—';
  }
  return `₹${amount.toLocaleString('en-IN')}`;
}

function formatModeLabel(rawMode) {
  const mode = normalizeOrderMode(rawMode);
  if (mode === 'pickup') {
    return rawMode && String(rawMode).toLowerCase().includes('takeaway')
      ? 'Takeaway'
      : 'Pick Up';
  }
  return 'Delivery';
}

function getStatusStyles(category) {
  if (category === 'completed') {
    return { badge: styles.badgeCompleted, text: styles.badgeTextCompleted };
  }
  if (category === 'cancelled') {
    return { badge: styles.badgeCancelled, text: styles.badgeTextCancelled };
  }
  return { badge: styles.badgeOngoing, text: styles.badgeTextOngoing };
}

const OrderCard = ({
  order,
  onViewDetails,
  onTrackOrder,
  onReorder,
  isReordering = false,
}) => {
  if (!order) {
    return null;
  }

  const badge = getOrderStatusBadge(order.status);
  const badgeStyle = getStatusStyles(badge.category);
  const showTrack = canTrackOrder(order);
  const showReorder = canReorderOrder(order);
  const orderCode = order.orderCode || (order.id ? `#${order.id}` : '—');
  const itemCount =
    typeof order.itemCount === 'number'
      ? order.itemCount
      : Array.isArray(order.items)
      ? order.items.reduce((sum, item) => sum + Number(item.quantity || 1), 0)
      : null;

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        {order.restaurantImage ? (
          <Image
            source={{ uri: order.restaurantImage }}
            style={styles.thumbnail}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.thumbnailFallback}>
            <Text style={styles.thumbnailInitial}>
              {(order.restaurantName || 'Q').trim().charAt(0).toUpperCase()}
            </Text>
          </View>
        )}

        <View style={styles.infoColumn}>
          <View style={styles.titleRow}>
            <Text style={styles.restaurantName} numberOfLines={1}>
              {order.restaurantName || 'Restaurant'}
            </Text>
            <View style={[styles.badge, badgeStyle.badge]}>
              <Text style={[styles.badgeText, badgeStyle.text]}>
                {badge.label}
              </Text>
            </View>
          </View>

          <Text style={styles.metaText} numberOfLines={1}>
            {orderCode}  |  {formatModeLabel(order.mode)}
          </Text>

          <Text style={styles.dateText} numberOfLines={1}>
            {order.dateTimeLabel || 'Date unavailable'}
          </Text>

          <View style={styles.amountRow}>
            <Text style={styles.amountText}>{formatMoney(order.totalCost)}</Text>
            <Text style={styles.amountDivider}> | </Text>
            <Text style={styles.itemsCountText}>
              {typeof itemCount === 'number'
                ? `${itemCount} ${itemCount === 1 ? 'Item' : 'Items'}`
                : '— Items'}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.actionsRow}>
        <Pressable
          onPress={() => onViewDetails?.(order)}
          style={({ pressed }) => [
            styles.secondaryButton,
            pressed && styles.secondaryButtonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel={`View details for ${orderCode}`}
        >
          <Text style={styles.secondaryButtonText}>View Details</Text>
        </Pressable>

        {showTrack ? (
          <Pressable
            onPress={() => onTrackOrder?.(order)}
            style={({ pressed }) => [
              styles.primaryButton,
              pressed && styles.primaryButtonPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel={`Track order ${orderCode}`}
          >
            <Text style={styles.primaryButtonText}>Track Order</Text>
          </Pressable>
        ) : showReorder ? (
          <Pressable
            onPress={() => onReorder?.(order)}
            disabled={isReordering}
            style={({ pressed }) => [
              styles.primaryButton,
              isReordering && styles.primaryButtonDisabled,
              pressed && !isReordering && styles.primaryButtonPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel={`Re-order ${orderCode}`}
          >
            {isReordering ? (
              <ActivityIndicator size="small" color="#FFFFFF" />
            ) : (
              <Text style={styles.primaryButtonText}>Re-Order</Text>
            )}
          </Pressable>
        ) : null}
      </View>
    </View>
  );
};

export default React.memo(OrderCard);

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#F1E8E2',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  thumbnail: {
    width: 64,
    height: 64,
    borderRadius: 8,
    backgroundColor: '#F3E9E2',
  },
  thumbnailFallback: {
    width: 64,
    height: 64,
    borderRadius: 8,
    backgroundColor: '#FFE8E2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbnailInitial: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FF5846',
  },
  infoColumn: {
    flex: 1,
    marginLeft: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  restaurantName: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    color: '#1F242B',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  badgeOngoing: {
    backgroundColor: '#FFF0D8',
  },
  badgeTextOngoing: {
    color: '#D9822B',
  },
  badgeCompleted: {
    backgroundColor: '#E1F5EA',
  },
  badgeTextCompleted: {
    color: '#248A4E',
  },
  badgeCancelled: {
    backgroundColor: '#FDE7E7',
  },
  badgeTextCancelled: {
    color: '#D93838',
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '600',
  },
  metaText: {
    marginTop: 2,
    fontSize: 11,
    color: '#687078',
  },
  dateText: {
    marginTop: 2,
    fontSize: 10,
    color: '#8A929A',
  },
  amountRow: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  amountText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1F242B',
  },
  amountDivider: {
    fontSize: 11,
    color: '#CBD2D9',
  },
  itemsCountText: {
    fontSize: 11,
    color: '#687078',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
  },
  secondaryButton: {
    flex: 1,
    height: 36,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#F49D92',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonPressed: {
    backgroundColor: '#FFF4F2',
  },
  secondaryButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FF5846',
  },
  primaryButton: {
    flex: 1,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#FF5846',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonPressed: {
    backgroundColor: '#E64B3A',
  },
  primaryButtonDisabled: {
    opacity: 0.65,
  },
  primaryButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
