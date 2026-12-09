import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { AppIcon } from '../../../components/ui/Badge';
import { colors } from '../../../theme/colors';
import { radii } from '../../../theme/spacing';

export function FavouriteRestaurantCard({
  restaurant,
  isFavourite,
  onToggleFavourite,
  onPress,
}) {
  return (
    <Pressable
      onPress={() => onPress?.(restaurant)}
      style={styles.card}
      accessibilityRole="button"
      accessibilityLabel={`Open ${restaurant.name}`}
    >
      <Image
        source={restaurant.image}
        resizeMode="cover"
        style={styles.image}
        accessibilityIgnoresInvertColors
      />
      <View style={styles.details}>
        <View style={styles.nameRow}>
          <Text style={styles.name} numberOfLines={1}>
            {restaurant.name}
          </Text>
          <Pressable
            onPress={event => {
              event.stopPropagation();
              onToggleFavourite?.(restaurant.id);
            }}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={`Toggle favourite ${restaurant.name}`}
          >
            <AppIcon
              name={isFavourite ? 'heartFilled' : 'heart'}
              size={17}
              color={isFavourite ? colors.authCoral : '#8B96A6'}
            />
          </Pressable>
        </View>
        <View style={styles.tag}>
          <Text style={styles.tagText}>{restaurant.categoryTag}</Text>
        </View>
        <View style={styles.meta}>
          <Text style={styles.price}>₹{restaurant.priceForOne}</Text>
          <View style={styles.dot} />
          <AppIcon name="clock" size={11} color="#E99A83" />
          <Text style={styles.metaText}>{restaurant.eta}</Text>
          <View style={styles.dot} />
          <Text style={styles.metaText}>{restaurant.rating}</Text>
          <AppIcon name="star" size={10} color="#F1A900" />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 94,
    flexDirection: 'row',
    overflow: 'hidden',
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: '#E4E6EA',
    backgroundColor: colors.white,
    marginBottom: 13,
  },
  image: {
    width: '36%',
    height: '100%',
  },
  details: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 11,
    justifyContent: 'space-between',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  name: {
    flex: 1,
    color: colors.textCharcoal,
    fontSize: 13,
    fontWeight: '600',
  },
  tag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 3,
    backgroundColor: '#F3F5F8',
  },
  tagText: {
    color: '#728095',
    fontSize: 8,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  price: {
    color: colors.textCharcoal,
    fontSize: 10,
    fontWeight: '600',
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: '#6E7888',
  },
  metaText: {
    color: '#8994A5',
    fontSize: 9,
  },
});

export default FavouriteRestaurantCard;
