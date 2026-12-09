import { useCallback, useMemo, useState } from 'react';
import {
  DISTANCE_CHOICES,
  EXPLORE_RESTAURANTS,
  FILTER_OPTIONS,
  FOOD_CATEGORIES,
  OFFER_BANNERS,
  ORDER_AGAIN_ITEMS,
  PROMO_BANNERS,
  SPOTLIGHT_RESTAURANTS,
} from '../../../constants/cuisines';
import { useCartStore } from '../../../store/cartStore';

const DEFAULT_FILTERS = {
  sortBy: 'relevance',
  cuisine: 'All',
  minRating: 0,
  distance: 'any',
};

export function useHomeFeed() {
  const { itemsById, totalCount, totalAmount, addItem, decrementItem } =
    useCartStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [favouriteIds, setFavouriteIds] = useState({});

  const handleSelectCategory = useCallback(category => {
    setSelectedCategory(prev => (prev?.id === category.id ? null : category));
  }, []);

  const handleToggleFavourite = useCallback(restaurantId => {
    setFavouriteIds(prev => ({
      ...prev,
      [restaurantId]: !prev[restaurantId],
    }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
    setSelectedCategory(null);
  }, []);

  const activeFilterIds = useMemo(() => {
    const ids = [];
    if (filters.sortBy !== 'relevance') {
      ids.push('sort');
    }
    if (filters.cuisine !== 'All') {
      ids.push('cuisines');
    }
    if (filters.minRating > 0) {
      ids.push('ratings');
    }
    if (filters.distance !== 'any') {
      ids.push('distance');
    }
    if (ids.length > 0) {
      ids.unshift('filter');
    }
    return ids;
  }, [filters]);

  const activeCuisineFilter =
    selectedCategory?.filterKey ||
    (filters.cuisine !== 'All' ? filters.cuisine : '');

  const filteredOrderAgain = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ORDER_AGAIN_ITEMS.filter(item => {
      if (
        activeCuisineFilter &&
        item.category.toLowerCase() !== activeCuisineFilter.toLowerCase() &&
        !item.dishName.toLowerCase().includes(activeCuisineFilter.toLowerCase())
      ) {
        return false;
      }
      if (!q) {
        return true;
      }
      return (
        item.restaurantName.toLowerCase().includes(q) ||
        item.dishName.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, activeCuisineFilter]);

  const applyRestaurantFilters = useCallback(
    list => {
      const q = searchQuery.trim().toLowerCase();
      const maxKm =
        DISTANCE_CHOICES.find(d => d.id === filters.distance)?.maxKm || null;

      const filtered = list.filter(restaurant => {
        if (filters.minRating > 0 && restaurant.rating < filters.minRating) {
          return false;
        }
        if (maxKm != null && restaurant.distanceKm > maxKm) {
          return false;
        }
        if (activeCuisineFilter) {
          const matchesTag = restaurant.tags?.some(tag =>
            tag.toLowerCase().includes(activeCuisineFilter.toLowerCase()),
          );
          if (!matchesTag) {
            return false;
          }
        }
        if (!q) {
          return true;
        }
        return (
          restaurant.name.toLowerCase().includes(q) ||
          restaurant.tags?.some(t => t.toLowerCase().includes(q))
        );
      });

      if (filters.sortBy === 'rating') {
        return [...filtered].sort((a, b) => b.rating - a.rating);
      }
      if (filters.sortBy === 'delivery_time') {
        return [...filtered].sort((a, b) => a.etaMins - b.etaMins);
      }
      if (filters.sortBy === 'price_low') {
        return [...filtered].sort((a, b) => a.priceForOne - b.priceForOne);
      }
      return filtered;
    },
    [searchQuery, filters, activeCuisineFilter],
  );

  const filteredSpotlight = useMemo(
    () => applyRestaurantFilters(SPOTLIGHT_RESTAURANTS),
    [applyRestaurantFilters],
  );

  const filteredExplore = useMemo(
    () => applyRestaurantFilters(EXPLORE_RESTAURANTS),
    [applyRestaurantFilters],
  );

  return {
    banners: PROMO_BANNERS,
    activeSlideIndex,
    setActiveSlideIndex,
    categories: FOOD_CATEGORIES,
    selectedCategory,
    handleSelectCategory,
    filterOptions: FILTER_OPTIONS,
    filters,
    setFilters,
    resetFilters,
    activeFilterIds,
    searchQuery,
    setSearchQuery,
    orderAgainItems: filteredOrderAgain,
    spotlightRestaurants: filteredSpotlight,
    offerBanners: OFFER_BANNERS,
    exploreRestaurants: filteredExplore,
    favouriteIds,
    handleToggleFavourite,
    cartItemsById: itemsById,
    totalCartCount: totalCount,
    totalCartAmount: totalAmount,
    handleAddItem: addItem,
    handleDecrementItem: decrementItem,
  };
}
