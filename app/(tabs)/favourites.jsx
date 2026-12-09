import { useNavigation } from '@react-navigation/native';
import React, { useCallback, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomSheet } from '../../src/components/ui/BottomSheet';
import { Screen } from '../../src/components/layout/Screen';
import { AppIcon } from '../../src/components/ui/Badge';
import { BottomNavigationBar } from '../../src/components/ui/Tabs';
import { ROUTES } from '../../src/constants/routes';
import { FavouriteFilterSheet } from '../../src/features/home/components/FavouriteFilterSheet';
import { FavouriteRestaurantCard } from '../../src/features/home/components/FavouriteRestaurantCard';
import { useCartStore } from '../../src/store/cartStore';
import { colors } from '../../src/theme/colors';
import { spacing } from '../../src/theme/spacing';

const CUISINE_CHIPS = [
  'Italian',
  'Indian',
  'Mexican',
  'Asian',
  'Mughlai',
  'Continental',
];

const FAVOURITE_RESTAURANTS = [
  {
    id: 'favourite-third-wave',
    name: 'Third Wave',
    categoryTag: 'FASTFOOD',
    cuisine: 'Italian',
    priceForOne: 375,
    eta: '30 mins',
    etaMins: 30,
    rating: 4.5,
    distanceKm: 1.5,
    tags: ['FAST FOOD', 'BEVERAGES'],
    image: require('../../assets/images/favourite-third-wave-reference.png'),
  },
  {
    id: 'favourite-pizza-bakery',
    name: 'Pizza Bakery',
    categoryTag: 'FASTFOOD',
    cuisine: 'Italian',
    priceForOne: 375,
    eta: '30 mins',
    etaMins: 30,
    rating: 4.5,
    distanceKm: 3.4,
    tags: ['FAST FOOD', 'PIZZA'],
    image: require('../../assets/images/favourite-pizza-bakery-reference.png'),
  },
  {
    id: 'favourite-spice-corridor',
    name: 'The Spice Corridor',
    categoryTag: 'FASTFOOD',
    cuisine: 'Indian',
    priceForOne: 375,
    eta: '30 mins',
    etaMins: 30,
    rating: 4.5,
    distanceKm: 2.1,
    tags: ['FAST FOOD', 'BURGER', 'CHICKEN'],
    image: require('../../assets/images/favourite-spice-corridor-reference.png'),
  },
];

export default function FavouritesScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { itemsById, totalCount, totalAmount, addItem, decrementItem } =
    useCartStore();
  const [favouriteIds, setFavouriteIds] = useState({
    'favourite-third-wave': true,
    'favourite-pizza-bakery': true,
    'favourite-spice-corridor': true,
  });
  const [activeCuisineChips, setActiveCuisineChips] = useState([
    'Italian',
    'Indian',
  ]);
  const [appliedCuisines, setAppliedCuisines] = useState(['Italian', 'Indian']);
  const [sheetCuisines, setSheetCuisines] = useState(['Indian']);
  const [hasOpenedFilter, setHasOpenedFilter] = useState(false);
  const [priceRange, setPriceRange] = useState([3, 16]);
  const [filterVisible, setFilterVisible] = useState(false);
  const [cartVisible, setCartVisible] = useState(false);

  const handleBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate(ROUTES.HOME);
    }
  }, [navigation]);

  const handleSelectTab = useCallback(
    tabId => {
      if (tabId === 'home') {
        navigation.navigate(ROUTES.HOME);
      } else if (tabId === 'search') {
        navigation.navigate(ROUTES.SEARCH);
      } else if (tabId === 'cart') {
        setCartVisible(true);
      }
    },
    [navigation],
  );

  const toggleFavourite = restaurantId => {
    setFavouriteIds(current => ({
      ...current,
      [restaurantId]: !current[restaurantId],
    }));
  };

  const toggleCuisineChip = cuisine => {
    const next = activeCuisineChips.includes(cuisine)
      ? activeCuisineChips.filter(item => item !== cuisine)
      : [...activeCuisineChips, cuisine];
    setActiveCuisineChips(next);
    setAppliedCuisines(next);
  };

  const openFilter = () => {
    setSheetCuisines(hasOpenedFilter ? [...appliedCuisines] : ['Indian']);
    setHasOpenedFilter(true);
    setFilterVisible(true);
  };

  const visibleRestaurants = useMemo(
    () =>
      FAVOURITE_RESTAURANTS.filter(restaurant => {
        if (!favouriteIds[restaurant.id]) {
          return false;
        }
        if (
          appliedCuisines.length > 0 &&
          !appliedCuisines.includes(restaurant.cuisine)
        ) {
          return false;
        }
        const priceValue = restaurant.priceForOne / 100;
        return priceValue >= priceRange[0] && priceValue <= priceRange[1];
      }),
    [appliedCuisines, favouriteIds, priceRange],
  );

  const cartEntries = Object.values(itemsById);

  return (
    <Screen
      backgroundColor={colors.peachBg}
      statusBarColor={colors.peachBg}
      barStyle="dark-content"
      edges={['top', 'bottom']}
    >
      <View style={styles.root}>
        <View style={styles.header}>
          <Pressable
            onPress={handleBack}
            style={styles.backButton}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            hitSlop={8}
          >
            <AppIcon name="chevronLeft" size={18} color={colors.textCharcoal} />
          </Pressable>
          <Text style={styles.headerTitle}>Favourites</Text>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.content,
            { paddingBottom: Math.max(insets.bottom, spacing.md) + 92 },
          ]}
        >
          <Pressable
            onPress={openFilter}
            style={styles.sectionHeading}
            accessibilityRole="button"
            accessibilityLabel="Open restaurant filters"
          >
            <Text style={styles.sectionTitle}>Saved Restaurants</Text>
            <View style={styles.sectionRule} />
          </Pressable>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipRow}
          >
            {CUISINE_CHIPS.map(cuisine => {
              const active = activeCuisineChips.includes(cuisine);
              return (
                <Pressable
                  key={cuisine}
                  onPress={() => toggleCuisineChip(cuisine)}
                  style={[styles.chip, active && styles.chipActive]}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                >
                  <Text
                    style={[styles.chipText, active && styles.chipTextActive]}
                  >
                    {cuisine}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          <View style={styles.restaurantList}>
            {visibleRestaurants.length ? (
              visibleRestaurants.map(restaurant => (
                <FavouriteRestaurantCard
                  key={restaurant.id}
                  restaurant={restaurant}
                  isFavourite={Boolean(favouriteIds[restaurant.id])}
                  onToggleFavourite={toggleFavourite}
                  onPress={item =>
                    navigation.navigate(ROUTES.RESTAURANT, { restaurant: item })
                  }
                />
              ))
            ) : (
              <Text style={styles.emptyText}>
                No saved restaurants match these filters.
              </Text>
            )}
          </View>
        </ScrollView>

        <BottomNavigationBar
          activeTab="profile"
          cartCount={totalCount}
          onSelectTab={handleSelectTab}
        />

        <FavouriteFilterSheet
          visible={filterVisible}
          initialCuisines={sheetCuisines}
          initialPriceRange={priceRange}
          onClose={() => setFilterVisible(false)}
          onApply={({ cuisines, priceRange: nextPriceRange }) => {
            setAppliedCuisines(cuisines);
            setActiveCuisineChips(cuisines);
            setPriceRange(nextPriceRange);
            setFilterVisible(false);
          }}
        />

        <BottomSheet
          visible={cartVisible}
          onClose={() => setCartVisible(false)}
          title="Your Cart"
        >
          {cartEntries.length ? (
            <View style={styles.cartContents}>
              {cartEntries.map(entry => (
                <View key={entry.id} style={styles.cartRow}>
                  <Text style={styles.cartName}>
                    {entry.quantity} × {entry.dishName || entry.name}
                  </Text>
                  <Text style={styles.cartPrice}>
                    ₹{entry.price * entry.quantity}
                  </Text>
                  <Pressable
                    onPress={() => decrementItem(entry.id)}
                    accessibilityRole="button"
                    accessibilityLabel={`Remove one ${
                      entry.dishName || entry.name
                    }`}
                  >
                    <Text style={styles.cartControl}>−</Text>
                  </Pressable>
                  <Pressable
                    onPress={() => addItem(entry)}
                    accessibilityRole="button"
                    accessibilityLabel={`Add one ${
                      entry.dishName || entry.name
                    }`}
                  >
                    <Text style={styles.cartControl}>+</Text>
                  </Pressable>
                </View>
              ))}
              <View style={styles.cartTotal}>
                <Text style={styles.cartName}>Total</Text>
                <Text style={styles.cartPrice}>₹{totalAmount}</Text>
              </View>
            </View>
          ) : (
            <Text style={styles.emptyText}>Your cart is empty.</Text>
          )}
        </BottomSheet>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.peachBg,
  },
  header: {
    minHeight: 34,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
  },
  backButton: {
    width: 21,
    height: 32,
    alignItems: 'flex-start',
    justifyContent: 'center',
    marginRight: 4,
  },
  headerTitle: {
    color: colors.textCharcoal,
    fontSize: 13,
    fontWeight: '600',
  },
  content: {
    paddingTop: spacing.lg,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  sectionTitle: {
    color: colors.textCharcoal,
    fontSize: 13,
    fontWeight: '600',
  },
  sectionRule: {
    height: 1,
    flex: 1,
    backgroundColor: '#E8DFD8',
  },
  chipRow: {
    paddingHorizontal: spacing.md,
    gap: spacing.xs,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
  },
  chip: {
    height: 24,
    justifyContent: 'center',
    paddingHorizontal: 9,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: '#B9C2CE',
    backgroundColor: '#FFF9F5',
  },
  chipActive: {
    borderColor: colors.authCoral,
    backgroundColor: colors.authCoral,
  },
  chipText: {
    color: colors.textCharcoal,
    fontSize: 10,
  },
  chipTextActive: {
    color: colors.white,
  },
  restaurantList: {
    paddingHorizontal: spacing.md,
    paddingTop: 1,
  },
  emptyText: {
    color: colors.textSecondary,
    fontSize: 12,
    lineHeight: 18,
    padding: spacing.md,
  },
  cartContents: {
    gap: spacing.sm,
    paddingBottom: spacing.md,
  },
  cartRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  cartName: {
    flex: 1,
    color: colors.textCharcoal,
    fontSize: 13,
    fontWeight: '600',
  },
  cartPrice: {
    color: colors.textCharcoal,
    fontSize: 12,
    fontWeight: '600',
  },
  cartControl: {
    color: colors.authCoral,
    fontSize: 20,
  },
  cartTotal: {
    borderTopWidth: 1,
    borderColor: colors.divider,
    paddingTop: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
  },
});
