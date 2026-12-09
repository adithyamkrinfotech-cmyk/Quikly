import { useNavigation } from '@react-navigation/native';
import React, { useCallback, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ExploreRestaurantCard } from '../../src/components/cards/RestaurantCard';
import { Screen } from '../../src/components/layout/Screen';
import { AppIcon } from '../../src/components/ui/Badge';
import { BottomSheet } from '../../src/components/ui/BottomSheet';
import { BottomNavigationBar } from '../../src/components/ui/Tabs';
import { ROUTES } from '../../src/constants/routes';
import { SectionHeader } from '../../src/features/home/components/SectionHeader';
import { NoResults } from '../../src/features/search/components/NoResults';
import { RecentSearches } from '../../src/features/search/components/RecentSearches';
import { SearchBar } from '../../src/features/search/components/SearchBar';
import { useSearch } from '../../src/features/search/hooks/useSearch';
import { useCartStore } from '../../src/store/cartStore';
import { useLocationStore } from '../../src/store/locationStore';
import { colors } from '../../src/theme/colors';
import { spacing } from '../../src/theme/spacing';

/**
 * Restaurant Search Screen supporting Default, Results, and No Results states.
 */
export default function SearchScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { itemsById, totalCount, totalAmount } = useCartStore();
  const { currentLocation } = useLocationStore();
  const {
    query,
    trimmedQuery,
    setQuery,
    searchState,
    recentSearches,
    popularSearches,
    popularRestaurants,
    matchingRestaurants,
    favouriteIds,
    handleSelectChip,
    handleToggleFavourite,
  } = useSearch();

  const [infoSheetType, setInfoSheetType] = useState(null); // 'cart' | 'profile' | null

  const handleGoBack = useCallback(() => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate(ROUTES.HOME);
    }
  }, [navigation]);

  const handleSelectTab = useCallback(
    tabId => {
      if (tabId === 'home') {
        handleGoBack();
        return;
      }
      if (tabId === 'search') {
        setInfoSheetType(null);
        return;
      }
      if (tabId === 'cart') {
        setInfoSheetType('cart');
        return;
      }
      if (tabId === 'profile') {
        navigation.navigate(ROUTES.FAVOURITES);
      }
    },
    [handleGoBack, navigation],
  );

  const displayedRestaurants =
    searchState === 'results' ? matchingRestaurants : popularRestaurants;
  const cartEntries = Object.values(itemsById);
  const locationTitle = currentLocation.label || currentLocation.city;

  return (
    <Screen
      backgroundColor={colors.peachBg}
      statusBarColor={colors.peachBg}
      barStyle="dark-content"
      edges={['top', 'bottom']}
    >
      <View style={styles.root}>
        {/* Top Back Header */}
        <View style={styles.header}>
          <Pressable
            onPress={handleGoBack}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            style={styles.backButton}
          >
            <AppIcon name="chevronLeft" size={20} color={colors.textCharcoal} />
          </Pressable>
          <Text style={styles.headerTitle}>Search</Text>
        </View>

        {/* Rounded Search Bar */}
        <View style={styles.searchBarWrap}>
          <SearchBar
            value={query}
            onChangeText={setQuery}
            placeholder="Search for restaurants near you"
          />
        </View>

        {/* Dynamic Search Content (State 1 Default / State 2 Results / State 3 No Results) */}
        <FlatList
          data={displayedRestaurants}
          keyExtractor={item => item.id}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingBottom: Math.max(insets.bottom, spacing.md) + 92,
          }}
          ListHeaderComponent={
            searchState === 'results' ? (
              <View style={styles.resultsHeaderWrap}>
                <SectionHeader
                  title="Restaurants"
                  titleStyle={styles.sectionTitle}
                />
              </View>
            ) : searchState === 'empty' ? (
              <View>
                <NoResults
                  query={trimmedQuery}
                  popularSearches={popularSearches}
                  onSelectSearch={handleSelectChip}
                />
                <View style={styles.popularHeaderWrap}>
                  <SectionHeader
                    title="Popular Restaurants"
                    titleStyle={styles.sectionTitle}
                  />
                </View>
              </View>
            ) : (
              <View>
                <RecentSearches
                  searches={recentSearches}
                  onSelectSearch={handleSelectChip}
                />
                <View style={styles.popularHeaderWrap}>
                  <SectionHeader
                    title="Popular Restaurants"
                    titleStyle={styles.sectionTitle}
                  />
                </View>
              </View>
            )
          }
          renderItem={({ item }) => (
            <ExploreRestaurantCard
              restaurant={item}
              isFavourite={Boolean(favouriteIds[item.id])}
              onToggleFavourite={handleToggleFavourite}
            />
          )}
        />

        {/* Floating Bottom Navigation Bar */}
        <BottomNavigationBar
          activeTab="search"
          cartCount={totalCount}
          onSelectTab={handleSelectTab}
        />

        <BottomSheet
          visible={Boolean(infoSheetType)}
          onClose={() => setInfoSheetType(null)}
          title={infoSheetType === 'cart' ? 'Your Cart' : 'Profile'}
        >
          {infoSheetType === 'cart' ? (
            cartEntries.length > 0 ? (
              <View style={styles.sheetBody}>
                {cartEntries.map(entry => (
                  <View key={entry.id} style={styles.cartRow}>
                    <Text style={styles.cartItemTitle}>
                      {entry.quantity}x {entry.dishName}
                    </Text>
                    <Text style={styles.cartItemPrice}>
                      ₹{entry.price * entry.quantity}
                    </Text>
                  </View>
                ))}
                <View style={styles.cartTotalRow}>
                  <Text style={styles.cartTotalLabel}>Total</Text>
                  <Text style={styles.cartTotalValue}>₹{totalAmount}</Text>
                </View>
              </View>
            ) : (
              <Text style={styles.emptySheetText}>
                Your cart is empty. Add items from Home to get started.
              </Text>
            )
          ) : (
            <Text style={styles.emptySheetText}>
              Delivering to {locationTitle} ({currentLocation.area}).
            </Text>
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.sm,
  },
  backButton: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.xs,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.textCharcoal,
  },
  searchBarWrap: {
    paddingHorizontal: spacing.xl,
    marginTop: spacing.xs,
  },
  resultsHeaderWrap: {
    marginTop: spacing.lg + 2,
  },
  popularHeaderWrap: {
    marginTop: spacing.xl,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textCharcoal,
    letterSpacing: 0,
  },
  sheetBody: {
    gap: spacing.sm,
    paddingBottom: spacing.md,
  },
  cartRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cartItemTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textCharcoal,
  },
  cartItemPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textCharcoal,
  },
  cartTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    paddingTop: spacing.sm,
    marginTop: spacing.xs,
  },
  cartTotalLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textCharcoal,
  },
  cartTotalValue: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.authCoral,
  },
  emptySheetText: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
    paddingBottom: spacing.md,
  },
});
