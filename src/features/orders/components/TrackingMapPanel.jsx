import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

function projectPoint(point, bounds) {
  if (!point || !bounds) {
    return null;
  }
  const latSpan = Math.max(bounds.maxLat - bounds.minLat, 0.002);
  const lngSpan = Math.max(bounds.maxLng - bounds.minLng, 0.002);
  const xPct = 15 + ((point.lng - bounds.minLng) / lngSpan) * 70;
  const yPct = 18 + ((bounds.maxLat - point.lat) / latSpan) * 64;
  return { xPct, yPct };
}

function getBounds(points) {
  const valid = points.filter(
    p =>
      p &&
      typeof p.lat === 'number' &&
      typeof p.lng === 'number' &&
      Number.isFinite(p.lat) &&
      Number.isFinite(p.lng),
  );
  if (valid.length === 0) {
    return null;
  }
  return valid.reduce(
    (acc, p) => ({
      minLat: Math.min(acc.minLat, p.lat),
      maxLat: Math.max(acc.maxLat, p.lat),
      minLng: Math.min(acc.minLng, p.lng),
      maxLng: Math.max(acc.maxLng, p.lng),
    }),
    {
      minLat: valid[0].lat,
      maxLat: valid[0].lat,
      minLng: valid[0].lng,
      maxLng: valid[0].lng,
    },
  );
}

const TrackingMapPanel = ({
  tracking,
  isLoading = false,
  error = null,
  connectionState = 'idle',
  locationPermission = 'unknown',
  onRequestPermission,
  onRetry,
}) => {
  const restaurantLocation = tracking?.restaurantLocation || null;
  const deliveryLocation = tracking?.deliveryLocation || null;
  const riderLocation = tracking?.rider?.location || tracking?.riderLocation || null;

  const hasAnyCoordinates = Boolean(
    restaurantLocation || deliveryLocation || riderLocation,
  );
  const bounds = getBounds([
    restaurantLocation,
    deliveryLocation,
    riderLocation,
  ]);
  const restaurantPoint = projectPoint(restaurantLocation, bounds);
  const deliveryPoint = projectPoint(deliveryLocation, bounds);
  const riderPoint = projectPoint(riderLocation, bounds);

  return (
    <View style={styles.mapContainer}>
      <View style={styles.roadH1} />
      <View style={styles.roadH2} />
      <View style={styles.roadV1} />
      <View style={styles.roadV2} />

      {hasAnyCoordinates ? (
        <>
          {restaurantPoint ? (
            <View
              style={[
                styles.markerWrapper,
                { left: `${restaurantPoint.xPct}%`, top: `${restaurantPoint.yPct}%` },
              ]}
            >
              <View style={styles.restaurantMarker} />
              <Text style={styles.markerTag}>Restaurant</Text>
            </View>
          ) : null}

          {deliveryPoint ? (
            <View
              style={[
                styles.markerWrapper,
                { left: `${deliveryPoint.xPct}%`, top: `${deliveryPoint.yPct}%` },
              ]}
            >
              <View style={styles.destinationMarker} />
              <Text style={styles.markerTag}>Drop</Text>
            </View>
          ) : null}

          {riderPoint ? (
            <View
              style={[
                styles.markerWrapper,
                { left: `${riderPoint.xPct}%`, top: `${riderPoint.yPct}%` },
              ]}
            >
              <View style={styles.riderMarker} />
              <Text style={styles.markerTag}>Rider</Text>
            </View>
          ) : null}

          <View style={styles.mapBadge}>
            <Text style={styles.mapBadgeText}>
              Interactive map tiles require react-native-maps SDK.
            </Text>
          </View>
        </>
      ) : (
        <View style={styles.overlayCard}>
          {isLoading ? (
            <>
              <ActivityIndicator size="small" color="#FF5846" />
              <Text style={styles.overlayTitle}>Loading live map…</Text>
            </>
          ) : locationPermission === 'denied' ||
            locationPermission === 'never_ask_again' ? (
            <>
              <Text style={styles.overlayTitle}>Location access denied</Text>
              <Text style={styles.overlayBody}>
                Enable Android location permission to view your delivery point.
              </Text>
              {onRequestPermission ? (
                <Pressable
                  onPress={onRequestPermission}
                  style={styles.overlayButton}
                  accessibilityRole="button"
                >
                  <Text style={styles.overlayButtonText}>Allow Location</Text>
                </Pressable>
              ) : null}
            </>
          ) : (
            <>
              <Text style={styles.overlayTitle}>Live map unavailable</Text>
              <Text style={styles.overlayBody}>
                {error ||
                  'Map SDK (react-native-maps) and live tracking coordinates are not connected yet.'}
              </Text>
              {onRetry ? (
                <Pressable
                  onPress={onRetry}
                  style={styles.overlayButton}
                  accessibilityRole="button"
                >
                  <Text style={styles.overlayButtonText}>Retry</Text>
                </Pressable>
              ) : null}
            </>
          )}

          {connectionState === 'reconnecting' ||
          connectionState === 'disconnected' ? (
            <Text style={styles.connectionNote}>
              Tracking connection: {connectionState}
            </Text>
          ) : null}
        </View>
      )}
    </View>
  );
};

export default TrackingMapPanel;

const styles = StyleSheet.create({
  mapContainer: {
    height: 210,
    backgroundColor: '#ECEEF1',
    borderRadius: 14,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E1E5EA',
  },
  roadH1: {
    position: 'absolute',
    top: '32%',
    left: -10,
    right: -10,
    height: 10,
    backgroundColor: '#FFFFFF',
    transform: [{ rotate: '-6deg' }],
    opacity: 0.85,
  },
  roadH2: {
    position: 'absolute',
    top: '68%',
    left: -10,
    right: -10,
    height: 8,
    backgroundColor: '#FFFFFF',
    transform: [{ rotate: '4deg' }],
    opacity: 0.85,
  },
  roadV1: {
    position: 'absolute',
    top: -10,
    bottom: -10,
    left: '28%',
    width: 9,
    backgroundColor: '#FFFFFF',
    transform: [{ rotate: '12deg' }],
    opacity: 0.85,
  },
  roadV2: {
    position: 'absolute',
    top: -10,
    bottom: -10,
    right: '24%',
    width: 11,
    backgroundColor: '#FFFFFF',
    transform: [{ rotate: '-10deg' }],
    opacity: 0.85,
  },
  markerWrapper: {
    position: 'absolute',
    alignItems: 'center',
    transform: [{ translateX: -14 }, { translateY: -14 }],
  },
  restaurantMarker: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#FF5846',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  destinationMarker: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#1F242B',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  riderMarker: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#248A4E',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  markerTag: {
    marginTop: 2,
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.92)',
    fontSize: 9,
    fontWeight: '600',
    color: '#1F242B',
  },
  mapBadge: {
    position: 'absolute',
    bottom: 8,
    left: 10,
    right: 10,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  mapBadgeText: {
    fontSize: 10,
    color: '#52606A',
    textAlign: 'center',
  },
  overlayCard: {
    width: '86%',
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EFE3DC',
  },
  overlayTitle: {
    marginTop: 4,
    fontSize: 13,
    fontWeight: '700',
    color: '#1F242B',
    textAlign: 'center',
  },
  overlayBody: {
    marginTop: 4,
    fontSize: 11,
    lineHeight: 15,
    color: '#687078',
    textAlign: 'center',
  },
  overlayButton: {
    marginTop: 10,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#FF5846',
  },
  overlayButtonText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  connectionNote: {
    marginTop: 6,
    fontSize: 10,
    color: '#8A929A',
  },
});
