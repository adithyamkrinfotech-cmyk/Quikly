import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { RestaurantCard } from '../../../components/cards/RestaurantCard';
import { spacing } from '../../../theme/spacing';

export function SpotlightCarousel({
  restaurants = [],
  favouriteIds = {},
  onToggleFavourite,
  onSelectRestaurant,
}) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      {restaurants.map(restaurant => (
        <RestaurantCard
          key={restaurant.id}
          restaurant={restaurant}
          isFavourite={Boolean(favouriteIds[restaurant.id])}
          onToggleFavourite={onToggleFavourite}
          onPress={onSelectRestaurant}
        />
      ))}
    </ScrollView>
  );
}

export const SpotlightSection = SpotlightCarousel;

const styles = StyleSheet.create({
  content: {
    paddingLeft: spacing.xl,
    paddingRight: spacing.md,
  },
});

export default SpotlightCarousel;
