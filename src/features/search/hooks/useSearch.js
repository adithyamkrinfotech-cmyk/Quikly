import { useCallback, useMemo, useState } from 'react';
import { EXPLORE_RESTAURANTS } from '../../../constants/cuisines';

const DEFAULT_SEARCH_CHIPS = [
  'Starbucks',
  'Pizza Bakery',
  'Spice Corridor',
  'Magnolia Bakery',
];

export function useSearch(initialQuery = '') {
  const [query, setQuery] = useState(initialQuery);
  const [recentSearches, setRecentSearches] = useState(DEFAULT_SEARCH_CHIPS);
  const [favouriteIds, setFavouriteIds] = useState({});

  const trimmedQuery = query.trim();
  const hasQuery = trimmedQuery.length > 0;

  const matchingRestaurants = useMemo(() => {
    if (!hasQuery) {
      return [];
    }
    const q = trimmedQuery.toLowerCase();
    return EXPLORE_RESTAURANTS.filter(
      restaurant =>
        restaurant.name.toLowerCase().includes(q) ||
        restaurant.categoryTag?.toLowerCase().includes(q) ||
        restaurant.tags?.some(tag => tag.toLowerCase().includes(q)),
    );
  }, [hasQuery, trimmedQuery]);

  const searchState = !hasQuery
    ? 'default'
    : matchingRestaurants.length > 0
      ? 'results'
      : 'empty';

  const handleSelectChip = useCallback(label => {
    setQuery(label);
    setRecentSearches(prev => [
      label,
      ...prev.filter(item => item.toLowerCase() !== label.toLowerCase()),
    ]);
  }, []);

  const handleToggleFavourite = useCallback(restaurantId => {
    setFavouriteIds(prev => ({
      ...prev,
      [restaurantId]: !prev[restaurantId],
    }));
  }, []);

  return {
    query,
    trimmedQuery,
    setQuery,
    searchState,
    recentSearches,
    popularSearches: DEFAULT_SEARCH_CHIPS,
    popularRestaurants: EXPLORE_RESTAURANTS,
    matchingRestaurants,
    favouriteIds,
    handleSelectChip,
    handleToggleFavourite,
  };
}

export default useSearch;
