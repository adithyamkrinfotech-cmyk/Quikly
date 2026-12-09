import React from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';

const HEADER_IMAGE = require('../../../../assets/images/restaurant-reference-header.png');

export function RestaurantHeader({
  onBack,
  onPressDelivery,
  onPressHours,
}) {
  const { width } = useWindowDimensions();

  return (
    <View style={[styles.banner, { height: width * (227 / 430) }]}>
      <Image
        source={HEADER_IMAGE}
        resizeMode="stretch"
        style={styles.bannerImage}
      />
      <Pressable
        onPress={onBack}
        style={styles.backTarget}
        accessibilityRole="button"
        accessibilityLabel="Go back"
      />
      <View style={styles.details}>
        <Pressable
          onPress={onPressDelivery}
          style={styles.deliveryTarget}
          accessibilityRole="button"
          accessibilityLabel="Delivery information"
        />
        <Pressable
          onPress={onPressHours}
          style={styles.hoursTarget}
          accessibilityRole="button"
          accessibilityLabel="Restaurant opening hours"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    width: '100%',
    backgroundColor: '#493b30',
  },
  bannerImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  backTarget: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: '15%',
    height: '34%',
  },
  details: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '20%',
    flexDirection: 'row',
  },
  deliveryTarget: {
    width: '47%',
    height: '100%',
  },
  hoursTarget: {
    flex: 1,
    height: '100%',
  },
});

export default RestaurantHeader;
