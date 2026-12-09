import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../../theme/colors';
import { shadows } from '../../theme/shadows';
import { radii, spacing } from '../../theme/spacing';
import { AppIcon } from '../ui/Badge';

/**
 * "In The Spotlight" horizontal restaurant card matching the Home Screen reference.
 */
export function RestaurantCard({
  restaurant,
  isFavourite = false,
  onToggleFavourite,
  onPress,
}) {
  return (
    <Pressable
      onPress={() => onPress?.(restaurant)}
      style={({ pressed }) => [styles.card, shadows.card, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel={restaurant.name}
    >
      <View style={styles.imageWrap}>
        <Image
          source={restaurant.image}
          resizeMode="cover"
          style={styles.bannerImage}
          accessibilityIgnoresInvertColors
        />

        <View style={styles.ratingBadge}>
          <Text style={styles.ratingBadgeText}>{restaurant.rating}</Text>
          <AppIcon name="star" size={11} color="#F59E0B" />
        </View>

        <Pressable
          onPress={() => onToggleFavourite?.(restaurant.id)}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={`Toggle favourite ${restaurant.name}`}
          style={styles.heartBadge}
        >
          <AppIcon
            name={isFavourite ? 'heartFilled' : 'heart'}
            size={16}
            color={isFavourite ? colors.authCoral : colors.white}
          />
        </Pressable>
      </View>

      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={1}>
          {restaurant.name}
        </Text>

        <View style={styles.metaRow}>
          <Text style={styles.metaText}>₹{restaurant.priceForOne}</Text>
          <View style={styles.metaDot} />
          <AppIcon name="clock" size={13} color={colors.authCoral} />
          <Text style={styles.metaSecondary}>{restaurant.eta}</Text>
        </View>

        <View style={styles.tagsRow}>
          {restaurant.tags.map(tag => (
            <View key={tag} style={styles.tagPill}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
      </View>
    </Pressable>
  );
}

export const SpotlightRestaurantCard = RestaurantCard;

/**
 * Vertical "Explore Restaurants" card with image on the left (~37% width) and details on the right.
 */
export function ExploreRestaurantCard({
  restaurant,
  isFavourite = false,
  onToggleFavourite,
  onPress,
}) {
  return (
    <Pressable
      onPress={() => onPress?.(restaurant)}
      style={({ pressed }) => [
        styles.exploreCard,
        shadows.card,
        pressed && styles.pressed,
      ]}
      accessibilityRole="button"
      accessibilityLabel={`Explore ${restaurant.name}`}
    >
      <Image
        source={restaurant.image}
        resizeMode="cover"
        style={styles.exploreImage}
        accessibilityIgnoresInvertColors
      />

      <View style={styles.exploreBody}>
        <View style={styles.exploreTopRow}>
          <Text style={styles.exploreName} numberOfLines={1}>
            {restaurant.name}
          </Text>
          <Pressable
            onPress={() => onToggleFavourite?.(restaurant.id)}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={`Favourite ${restaurant.name}`}
          >
            <AppIcon
              name={isFavourite ? 'heartFilled' : 'heart'}
              size={18}
              color={isFavourite ? colors.authCoral : '#9CA3AF'}
            />
          </Pressable>
        </View>

        <View style={styles.exploreTagPill}>
          <Text style={styles.tagText}>{restaurant.categoryTag}</Text>
        </View>

        <View style={styles.exploreMetaRow}>
          <Text style={styles.metaText}>₹{restaurant.priceForOne}</Text>
          <View style={styles.metaDot} />
          <AppIcon name="clock" size={12} color={colors.authCoral} />
          <Text style={styles.metaSecondary}>{restaurant.eta}</Text>
          <View style={styles.metaDot} />
          <Text style={styles.metaSecondary}>{restaurant.rating}</Text>
          <AppIcon name="star" size={11} color="#F59E0B" />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 256,
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: '#EFE6E0',
    overflow: 'hidden',
    marginRight: spacing.md,
  },
  pressed: {
    opacity: 0.94,
  },
  imageWrap: {
    position: 'relative',
  },
  bannerImage: {
    width: '100%',
    height: 128,
  },
  ratingBadge: {
    position: 'absolute',
    top: spacing.sm + 2,
    left: spacing.sm + 2,
    backgroundColor: colors.white,
    borderRadius: radii.sm - 2,
    paddingHorizontal: 7,
    paddingVertical: 3,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  ratingBadgeText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: colors.textCharcoal,
  },
  heartBadge: {
    position: 'absolute',
    top: spacing.sm + 2,
    right: spacing.sm + 2,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(0, 0, 0, 0.28)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    padding: spacing.md,
  },
  name: {
    fontSize: 15.5,
    fontWeight: '700',
    color: colors.textCharcoal,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  metaText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: colors.textCharcoal,
  },
  metaSecondary: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  metaDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: colors.textSecondary,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: spacing.sm,
  },
  tagPill: {
    backgroundColor: colors.authCoral,
    borderRadius: 4,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  tagText: {
    fontSize: 9.5,
    fontWeight: '700',
    color: colors.white,
    letterSpacing: 0.3,
  },
  exploreCard: {
    backgroundColor: colors.white,
    borderRadius: radii.lg - 2,
    borderWidth: 1,
    borderColor: '#EFE6E0',
    padding: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: spacing.xl,
    marginBottom: spacing.md,
  },
  exploreImage: {
    width: '36%',
    height: 92,
    borderRadius: radii.md - 2,
  },
  exploreBody: {
    flex: 1,
    paddingLeft: spacing.md,
    justifyContent: 'space-between',
    minHeight: 86,
  },
  exploreTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  exploreName: {
    flex: 1,
    fontSize: 15.5,
    fontWeight: '700',
    color: colors.textCharcoal,
  },
  exploreTagPill: {
    alignSelf: 'flex-start',
    backgroundColor: colors.authCoral,
    borderRadius: 4,
    paddingHorizontal: 7,
    paddingVertical: 2.5,
    marginTop: 4,
  },
  exploreMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: spacing.sm,
  },
});

export default RestaurantCard;
