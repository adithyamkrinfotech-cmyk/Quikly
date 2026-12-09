import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ExploreRestaurantCard } from '../cards/RestaurantCard';
import { SectionHeader } from '../../features/home/components/SectionHeader';

/**
 * Vertical "Explore Restaurants" section listing restaurant cards.
 */
export function ExploreRestaurantsSection({
  restaurants = [],
  favouriteIds = {},
  onToggleFavourite,
  onSelectRestaurant,
}) {
  return (
    <View style={styles.section}>
      <SectionHeader title="EXPLORE RESTAURANTS" />
      {restaurants.map(restaurant => (
        <ExploreRestaurantCard
          key={restaurant.id}
          restaurant={restaurant}
          isFavourite={Boolean(favouriteIds[restaurant.id])}
          onToggleFavourite={onToggleFavourite}
          onPress={onSelectRestaurant}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: '100%',
  },
});

export default ExploreRestaurantsSection;
