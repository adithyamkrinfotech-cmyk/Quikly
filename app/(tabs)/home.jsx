import { useNavigation } from '@react-navigation/native';
import React, { useCallback, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { HomeHeader } from '../../src/components/layout/Header';
import { SafeArea } from '../../src/components/layout/SafeArea';
import { Screen } from '../../src/components/layout/Screen';
import { ExploreRestaurantsSection } from '../../src/components/layout/Section';
import { BottomSheet } from '../../src/components/ui/BottomSheet';
import { BottomNavigationBar } from '../../src/components/ui/Tabs';
import { ROUTES } from '../../src/constants/routes';
import { FoodCategoryList } from '../../src/features/home/components/CuisineChips';
import { FilterBar } from '../../src/features/home/components/ModeToggle';
import {
  OfferBannerCarousel,
  PromoBannerCarousel,
} from '../../src/features/home/components/OfferBanner';
import { OrderAgainRow } from '../../src/features/home/components/OrderAgainRow';
import { SectionHeader } from '../../src/features/home/components/SectionHeader';
import { SpotlightCarousel } from '../../src/features/home/components/SpotlightCarousel';
import { useHomeFeed } from '../../src/features/home/hooks/useHomeFeed';
import { SelectDeliveryLocationSheet } from '../../src/features/location/components/LocationSearch';
import { CustomiseSheet } from '../../src/features/restaurant/components/CustomiseSheet';
import { FilterSheet } from '../../src/features/search/components/FilterSheet';
import { SearchBar } from '../../src/features/search/components/SearchBar';
import { useLocationStore } from '../../src/store/locationStore';
import { colors } from '../../src/theme/colors';
import { spacing } from '../../src/theme/spacing';

export default function HomeScreen({ isBackdrop = false }) {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { currentLocation } = useLocationStore();
  const {
    banners,
    activeSlideIndex,
    setActiveSlideIndex,
    categories,
    selectedCategory,
    handleSelectCategory,
    filterOptions,
    filters,
    setFilters,
    resetFilters,
    activeFilterIds,
    searchQuery,
    setSearchQuery,
    orderAgainItems,
    spotlightRestaurants,
    offerBanners,
    exploreRestaurants,
    favouriteIds,
    handleToggleFavourite,
    cartItemsById,
    totalCartCount,
    totalCartAmount,
    handleAddItem,
    handleDecrementItem,
  } = useHomeFeed();

  const [isLocationSheetVisible, setIsLocationSheetVisible] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [filterSheetSection, setFilterSheetSection] = useState(null);
  const [customiseItem, setCustomiseItem] = useState(null);
  const [infoSheetType, setInfoSheetType] = useState(null); // 'notifications' | 'cart' | 'profile' | null

  const openLocationSheet = useCallback(() => {
    setIsLocationSheetVisible(true);
  }, []);

  const closeLocationSheet = useCallback(() => {
    setIsLocationSheetVisible(false);
  }, []);

  const handlePressCustomise = useCallback(item => {
    setCustomiseItem(item);
  }, []);

  const navigateToLocationSearch = useCallback(() => {
    navigation.navigate(ROUTES.SELECT_LOCATION);
  }, [navigation]);

  const navigateToRestaurant = useCallback(
    restaurant => {
      navigation.navigate(ROUTES.RESTAURANT, { restaurant });
    },
    [navigation],
  );

  const handleSelectTab = useCallback(
    tabId => {
      if (tabId === 'home') {
        setIsSearchOpen(false);
        setInfoSheetType(null);
        return;
      }
      if (tabId === 'search') {
        navigation.navigate(ROUTES.SEARCH);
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
    [navigation],
  );

  const locationTitle = currentLocation.label || currentLocation.city;
  const locationSubtitle = currentLocation.area;
  const cartEntries = Object.values(cartItemsById);

  const content = (
    <View style={styles.root}>
      {/* A. Top Location & Action Header */}
      <HomeHeader
        locationTitle={locationTitle}
        locationSubtitle={locationSubtitle}
        showLocationChevron
        onPressLocation={openLocationSheet}
        onPressSearch={() => setIsSearchOpen(true)}
        onPressNotifications={() => setInfoSheetType('notifications')}
      />

      {isSearchOpen ? (
        <View style={styles.searchWrap}>
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search for restaurants or dishes"
          />
        </View>
      ) : null}

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingBottom:
              Math.max(insets.bottom, spacing.md) +
              (totalCartCount > 0 ? 156 : 92),
          },
        ]}
      >
        {/* B. Promotional Banner Carousel */}
        <PromoBannerCarousel
          banners={banners}
          activeIndex={activeSlideIndex}
          onChangeIndex={setActiveSlideIndex}
        />

        {/* C. Food Categories */}
        <View style={styles.categoriesWrap}>
          <FoodCategoryList
            categories={categories}
            selectedCategoryId={selectedCategory?.id || null}
            onSelectCategory={handleSelectCategory}
          />
        </View>

        {/* D. Coral Filter & Sorting Bar */}
        <View style={styles.filterWrap}>
          <FilterBar
            options={filterOptions}
            activeFilterIds={activeFilterIds}
            onPressFilter={sectionId => setFilterSheetSection(sectionId)}
          />
        </View>

        {/* E. Order Again Section */}
        <View style={styles.sectionBlock}>
          <SectionHeader title="ORDER AGAIN" />
          <OrderAgainRow
            items={orderAgainItems}
            cartItemsById={cartItemsById}
            onAddItem={handleAddItem}
            onDecrementItem={handleDecrementItem}
            onPressCustomise={handlePressCustomise}
          />
        </View>

        {/* F. In The Spotlight Section */}
        <View style={styles.sectionBlock}>
          <SectionHeader title="IN THE SPOTLIGHT" />
          <SpotlightCarousel
            restaurants={spotlightRestaurants}
            favouriteIds={favouriteIds}
            onToggleFavourite={handleToggleFavourite}
            onSelectRestaurant={navigateToRestaurant}
          />
        </View>

        {/* G. Promotional Offer Carousel */}
        <View style={styles.sectionBlock}>
          <OfferBannerCarousel
            offers={offerBanners}
            onPressOffer={() => navigation.navigate(ROUTES.OFFERS)}
          />
        </View>

        {/* H. Explore Restaurants Section */}
        <View style={styles.sectionBlock}>
          <ExploreRestaurantsSection
            restaurants={exploreRestaurants}
            favouriteIds={favouriteIds}
            onToggleFavourite={handleToggleFavourite}
            onSelectRestaurant={navigateToRestaurant}
          />
        </View>
      </ScrollView>

      {/* I. Floating Bottom Navigation Bar */}
      {totalCartCount > 0 ? (
        <View
          style={[
            styles.checkoutDock,
            { paddingBottom: Math.max(insets.bottom, spacing.md) },
          ]}
        >
          <Pressable
            onPress={() =>
              navigation.navigate(ROUTES.RESTAURANT, {
                restaurant: { name: 'Starbucks' },
              })
            }
            style={styles.checkoutRestaurant}
            accessibilityRole="button"
            accessibilityLabel="Open Starbucks menu"
          >
            <Image
              source={require('../../assets/images/home-checkout-starbucks-reference.png')}
              style={styles.checkoutLogo}
              resizeMode="cover"
            />
            <Text style={styles.checkoutRestaurantName}>Starbucks</Text>
            <Text style={styles.checkoutViewMenu}>View Menu</Text>
          </Pressable>
          <Pressable
            onPress={() => setInfoSheetType('cart')}
            style={styles.checkoutButton}
            accessibilityRole="button"
            accessibilityLabel={`Proceed to checkout, ${totalCartCount} items, ₹${totalCartAmount}`}
          >
            <Text style={styles.checkoutSummary}>
              {totalCartCount} {totalCartCount === 1 ? 'Item' : 'Items'} | ₹
              {totalCartAmount}
            </Text>
            <Text style={styles.checkoutAction}>Proceed To Checkout</Text>
            <Text style={styles.checkoutChevron}>›</Text>
          </Pressable>
        </View>
      ) : (
        <BottomNavigationBar
          activeTab="home"
          cartCount={totalCartCount}
          onSelectTab={handleSelectTab}
        />
      )}

      {!isBackdrop ? (
        <>
          <SelectDeliveryLocationSheet
            visible={isLocationSheetVisible}
            onClose={closeLocationSheet}
            onNavigateToSearch={navigateToLocationSearch}
          />

          <FilterSheet
            visible={Boolean(filterSheetSection)}
            activeSection={filterSheetSection || 'filter'}
            filters={filters}
            onChangeFilters={setFilters}
            onReset={resetFilters}
            onClose={() => setFilterSheetSection(null)}
          />

          <CustomiseSheet
            visible={Boolean(customiseItem)}
            item={customiseItem}
            onClose={() => setCustomiseItem(null)}
            onConfirmAdd={(item, customisation) => {
              for (
                let index = 0;
                index < (customisation?.quantity || 1);
                index += 1
              ) {
                handleAddItem(item, customisation);
              }
            }}
          />

          <BottomSheet
            visible={Boolean(infoSheetType)}
            onClose={() => setInfoSheetType(null)}
            title={
              infoSheetType === 'cart'
                ? 'Your Cart'
                : infoSheetType === 'notifications'
                ? 'Notifications'
                : 'Profile'
            }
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
                    <Text style={styles.cartTotalValue}>
                      ₹{totalCartAmount}
                    </Text>
                  </View>
                </View>
              ) : (
                <Text style={styles.emptySheetText}>
                  Your cart is empty. Tap ADD on any item to get started.
                </Text>
              )
            ) : infoSheetType === 'notifications' ? (
              <Text style={styles.emptySheetText}>
                Flat 15% off on your order today. Explore top restaurants near{' '}
                {locationSubtitle}.
              </Text>
            ) : (
              <Text style={styles.emptySheetText}>
                Delivering to {locationTitle} ({locationSubtitle}).
              </Text>
            )}
          </BottomSheet>
        </>
      ) : null}
    </View>
  );

  if (isBackdrop) {
    return (
      <SafeArea edges={['top', 'bottom']} style={styles.root}>
        {content}
      </SafeArea>
    );
  }

  return (
    <Screen
      backgroundColor={colors.peachBg}
      statusBarColor={colors.peachBg}
      barStyle="dark-content"
      edges={['top', 'bottom']}
    >
      {content}
    </Screen>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.peachBg,
  },
  searchWrap: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xs,
    paddingBottom: spacing.xs,
  },
  scrollContent: {
    paddingTop: spacing.xs,
  },
  categoriesWrap: {
    marginTop: spacing.lg,
  },
  filterWrap: {
    marginTop: spacing.lg,
  },
  sectionBlock: {
    marginTop: spacing.xl,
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
  checkoutDock: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.white,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
  },
  checkoutRestaurant: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.peachHeader,
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  checkoutLogo: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.white,
  },
  checkoutRestaurantName: {
    flex: 1,
    color: colors.textCharcoal,
    fontSize: 13,
    fontWeight: '500',
  },
  checkoutViewMenu: {
    color: colors.textCharcoal,
    fontSize: 13,
    fontWeight: '600',
  },
  checkoutButton: {
    minHeight: 50,
    marginTop: spacing.sm,
    borderRadius: spacing.sm,
    backgroundColor: colors.authCoral,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  checkoutSummary: {
    flex: 1,
    color: colors.white,
    fontSize: 13,
    fontWeight: '500',
  },
  checkoutAction: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '600',
  },
  checkoutChevron: {
    color: colors.white,
    fontSize: 24,
    lineHeight: 28,
  },
});
