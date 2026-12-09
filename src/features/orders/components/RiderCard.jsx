import React, { useState } from 'react';
import {
  Image,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { getOrderCategory, normalizeOrderMode } from '../hooks/useOrders';

function PhoneIconButton({ phoneNumber, label, onUnavailable }) {
  const cleanPhone = typeof phoneNumber === 'string' ? phoneNumber.trim() : '';

  const handlePress = async () => {
    if (!cleanPhone) {
      onUnavailable?.(`No phone number available for ${label}.`);
      return;
    }
    const dialUrl = `tel:${cleanPhone.replace(/\s+/g, '')}`;
    try {
      const supported = await Linking.canOpenURL(dialUrl);
      if (!supported) {
        onUnavailable?.(`Phone dialer is unavailable for ${cleanPhone}.`);
        return;
      }
      await Linking.openURL(dialUrl);
    } catch {
      onUnavailable?.(`Could not open phone dialer for ${cleanPhone}.`);
    }
  };

  return (
    <Pressable
      onPress={handlePress}
      disabled={!cleanPhone}
      style={({ pressed }) => [
        styles.callButton,
        !cleanPhone && styles.callButtonDisabled,
        pressed && cleanPhone && styles.callButtonPressed,
      ]}
      accessibilityRole="button"
      accessibilityLabel={`Call ${label}`}
      accessibilityState={{ disabled: !cleanPhone }}
    >
      <View style={styles.phoneHandset} />
    </Pressable>
  );
}

function AvatarThumb({ uri, label }) {
  if (uri) {
    return (
      <Image source={{ uri }} style={styles.circleThumb} resizeMode="cover" />
    );
  }
  return (
    <View style={styles.circleThumbFallback}>
      <Text style={styles.circleThumbInitial}>
        {(label || 'Q').trim().charAt(0).toUpperCase()}
      </Text>
    </View>
  );
}

const RiderCard = ({ order, showItemsTitle = false }) => {
  const [callError, setCallError] = useState(null);

  if (!order) {
    return null;
  }

  const isPickup = normalizeOrderMode(order.mode) === 'pickup';
  const isCancelled = getOrderCategory(order.status) === 'cancelled';
  const restaurantName = order.restaurantName || 'Restaurant unavailable';
  const restaurantLabel = order.restaurantLabel || 'Restaurant';
  const restaurantPhone = order.restaurantPhone || null;

  if (isPickup) {
    return (
      <View style={styles.pickupStack}>
        {!isCancelled ? (
          <View style={styles.card}>
            <Text style={styles.pickupHeading}>Pickup Address</Text>
            <Text style={styles.pickupAddressText}>
              {order.pickupAddress ||
                order.restaurantAddress ||
                'Pickup address unavailable'}
            </Text>

            <Text style={[styles.pickupHeading, styles.pickupTimeHeading]}>
              Pickup Time
            </Text>
            <Text style={styles.pickupTimeText}>
              {order.pickupTime || 'Pickup time unavailable'}
            </Text>
          </View>
        ) : null}

        <View style={styles.restaurantStandaloneCard}>
          <View style={styles.entityRow}>
            <AvatarThumb uri={order.restaurantImage} label={restaurantName} />
            <View style={styles.entityInfo}>
              <Text style={styles.entityTitle} numberOfLines={1}>
                {restaurantName}
              </Text>
              <Text style={styles.entitySubtitle}>{restaurantLabel}</Text>
            </View>
            {!isCancelled || restaurantPhone ? (
              <PhoneIconButton
                phoneNumber={restaurantPhone}
                label={restaurantName}
                onUnavailable={setCallError}
              />
            ) : null}
          </View>
          {callError ? (
            <Text style={styles.callErrorText}>{callError}</Text>
          ) : null}
        </View>

        {showItemsTitle ? (
          <Text style={styles.invoiceHeaderTitle}>Invoice Details</Text>
        ) : null}
      </View>
    );
  }

  const recipientLabel = order.deliveryAddressLabel || 'Delivery Address';
  const fullAddress =
    order.deliveryAddress || 'Delivery address unavailable';
  const rider = order.rider || null;

  return (
    <View style={styles.deliveryContainer}>
      <View style={styles.topSection}>
        <View style={styles.entityRow}>
          <View style={styles.iconColumn}>
            <AvatarThumb uri={order.restaurantImage} label={restaurantName} />
            <View style={styles.verticalConnector} />
          </View>
          <View style={styles.entityInfo}>
            <Text style={styles.entityTitle} numberOfLines={1}>
              {restaurantName}
            </Text>
            <Text style={styles.entitySubtitle}>{restaurantLabel}</Text>
          </View>
          <PhoneIconButton
            phoneNumber={restaurantPhone}
            label={restaurantName}
            onUnavailable={setCallError}
          />
        </View>

        <View style={styles.entityRow}>
          <View style={styles.pinCircle}>
            <View style={styles.pinOuter}>
              <View style={styles.pinInner} />
            </View>
          </View>
          <View style={styles.entityInfo}>
            <Text style={styles.entityTitle} numberOfLines={1}>
              {order.recipientName
                ? `${recipientLabel} · ${order.recipientName}`
                : recipientLabel}
            </Text>
            <Text style={styles.addressBody}>{fullAddress}</Text>
          </View>
        </View>
      </View>

      <View style={styles.riderStrip}>
        {rider ? (
          <View style={styles.entityRow}>
            <AvatarThumb
              uri={rider.avatarUrl}
              label={rider.name || 'Delivery Partner'}
            />
            <View style={styles.entityInfo}>
              <Text style={styles.entityTitle} numberOfLines={1}>
                {rider.name || 'Delivery Partner'}
              </Text>
              <Text style={styles.entitySubtitle} numberOfLines={1}>
                {rider.phone ? `${rider.phone} | Delivery` : 'Delivery partner'}
              </Text>
            </View>
            <PhoneIconButton
              phoneNumber={rider.phone}
              label={rider.name || 'delivery partner'}
              onUnavailable={setCallError}
            />
          </View>
        ) : (
          <View style={styles.unassignedRow}>
            <View style={styles.unassignedAvatar}>
              <Text style={styles.unassignedInitial}>?</Text>
            </View>
            <View style={styles.entityInfo}>
              <Text style={styles.entityTitle}>Delivery partner not assigned</Text>
              <Text style={styles.entitySubtitle}>
                Rider details and contact will appear once assigned.
              </Text>
            </View>
          </View>
        )}

        {callError ? (
          <Text style={styles.callErrorText}>{callError}</Text>
        ) : null}
      </View>
    </View>
  );
};

export default RiderCard;

const styles = StyleSheet.create({
  pickupStack: {
    gap: 10,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F1E8E2',
    padding: 14,
  },
  pickupHeading: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1F242B',
  },
  pickupAddressText: {
    marginTop: 4,
    fontSize: 11,
    lineHeight: 16,
    color: '#687078',
  },
  pickupTimeHeading: {
    marginTop: 12,
  },
  pickupTimeText: {
    marginTop: 4,
    fontSize: 11,
    fontWeight: '600',
    color: '#30343A',
  },
  restaurantStandaloneCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F1E8E2',
    padding: 12,
  },
  invoiceHeaderTitle: {
    marginTop: 2,
    fontSize: 14,
    fontWeight: '700',
    color: '#1F242B',
  },
  deliveryContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F1E8E2',
    overflow: 'hidden',
  },
  topSection: {
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 12,
  },
  entityRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconColumn: {
    alignItems: 'center',
  },
  verticalConnector: {
    width: 1.5,
    height: 18,
    backgroundColor: '#D8DEE4',
    marginVertical: 2,
  },
  circleThumb: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#F3E9E2',
  },
  circleThumbFallback: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#FFE8E2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleThumbInitial: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FF5846',
  },
  pinCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#FF5846',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinOuter: {
    width: 12,
    height: 14,
    borderRadius: 6,
    borderWidth: 1.8,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinInner: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#FFFFFF',
  },
  entityInfo: {
    flex: 1,
    marginHorizontal: 10,
  },
  entityTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1F242B',
  },
  entitySubtitle: {
    marginTop: 2,
    fontSize: 11,
    color: '#687078',
  },
  addressBody: {
    marginTop: 2,
    fontSize: 11,
    lineHeight: 15,
    color: '#687078',
  },
  callButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#FF5846',
    alignItems: 'center',
    justifyContent: 'center',
  },
  callButtonPressed: {
    backgroundColor: '#E54B3A',
  },
  callButtonDisabled: {
    backgroundColor: '#F5B5AD',
  },
  phoneHandset: {
    width: 14,
    height: 14,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    borderTopColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomLeftRadius: 6,
    transform: [{ rotate: '-20deg' }],
  },
  riderStrip: {
    backgroundColor: '#FDE8DE',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  unassignedRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  unassignedAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#F6CFC0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  unassignedInitial: {
    fontSize: 14,
    fontWeight: '700',
    color: '#8D493A',
  },
  callErrorText: {
    marginTop: 8,
    fontSize: 11,
    color: '#B42318',
  },
});
