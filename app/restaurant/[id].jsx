import React, { useMemo, useState } from 'react';
import {
  Keyboard,
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppIcon, VegBadge } from '../../src/components/ui/Badge';
import { BottomSheet } from '../../src/components/ui/BottomSheet';
import { ROUTES } from '../../src/constants/routes';
import { ClosedBanner } from '../../src/features/restaurant/components/ClosedBanner';
import { CustomiseSheet } from '../../src/features/restaurant/components/CustomiseSheet';
import { FloatingCartBar } from '../../src/features/restaurant/components/FloatingCartBar';
import { MenuItemCard } from '../../src/features/restaurant/components/MenuItemCard';
import { MenuTabs } from '../../src/features/restaurant/components/MenuTabs';
import { ReplaceCartDialog } from '../../src/features/restaurant/components/ReplaceCartDialog';
import { RestaurantHeader } from '../../src/features/restaurant/components/RestaurantHeader';
import { VegFilter } from '../../src/features/restaurant/components/VegFilter';
import {
  MENU_ITEMS,
  useMenu,
} from '../../src/features/restaurant/hooks/useMenu';
import { useCartStore } from '../../src/store/cartStore';
import { colors } from '../../src/theme/colors';
import { radii, spacing } from '../../src/theme/spacing';

const ORDER_AGAIN_IMAGE = require('../../assets/images/restaurant-reference-caramel.png');
const ORDER_AGAIN_ITEMS = MENU_ITEMS.slice(0, 2);

export default function RestaurantScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const insets = useSafeAreaInsets();
  const {
    itemsById,
    totalCount,
    totalAmount,
    addItem,
    decrementItem,
    clearCart,
  } = useCartStore();
  const restaurant = route.params?.restaurant || {};
  const restaurantName = 'Starbucks';
  const restaurantId = restaurant.id || 'starbucks';
  const [foodFilter, setFoodFilter] = useState('All');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSubcategory, setActiveSubcategory] = useState(null);
  const [categorySheetVisible, setCategorySheetVisible] = useState(false);
  const [detailsItem, setDetailsItem] = useState(null);
  const [quantityItem, setQuantityItem] = useState(null);
  const [noticeType, setNoticeType] = useState(null);
  const [cartVisible, setCartVisible] = useState(false);
  const [pendingCart, setPendingCart] = useState(null);
  const { items, categories, collapsedSections, toggleSection } = useMenu(
    searchQuery,
    foodFilter,
  );
  const cartEntries = Object.values(itemsById);
  const filteredItems = useMemo(
    () =>
      activeSubcategory
        ? items.filter(item => item.subcategory === activeSubcategory)
        : items,
    [activeSubcategory, items],
  );

  const lineIdFor = item => `${restaurantId}_${item.id}`;
  const quantityFor = item => itemsById[lineIdFor(item)]?.quantity || 0;
  const isDifferentRestaurant = entry => {
    if (entry.restaurantName && restaurantName) {
      return entry.restaurantName !== restaurantName;
    }
    return Boolean(entry.restaurantId && entry.restaurantId !== restaurantId);
  };

  const addToCart = (item, quantity = 1, customisation = null) => {
    const lineItem = {
      ...item,
      id: lineIdFor(item),
      restaurantId,
      restaurantName,
    };
    for (let index = 0; index < quantity; index += 1) {
      addItem(lineItem, customisation);
    }
  };

  const requestAdd = (item, customisation = null) => {
    if (!item.available) {
      setNoticeType('item');
      return;
    }
    const hasOtherRestaurant = cartEntries.some(isDifferentRestaurant);
    if (hasOtherRestaurant) {
      setPendingCart({
        item,
        customisation,
        quantity: customisation?.quantity || 1,
      });
      setDetailsItem(null);
      return;
    }
    addToCart(item, customisation?.quantity || 1, customisation);
  };

  const confirmReplaceCart = () => {
    if (pendingCart) {
      clearCart();
      addToCart(
        pendingCart.item,
        pendingCart.quantity,
        pendingCart.customisation,
      );
    }
    setPendingCart(null);
  };

  const dismissReplaceCart = () => setPendingCart(null);
  const openDetails = item => {
    Keyboard.dismiss();
    setDetailsItem(item);
  };

  const openQuantitySelection = item => {
    Keyboard.dismiss();
    setQuantityItem(item);
  };

  const handleBack = () => {
    if (searchOpen) {
      Keyboard.dismiss();
      setSearchOpen(false);
      setSearchQuery('');
      setActiveSubcategory(null);
      return;
    }
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }
    navigation.navigate(ROUTES.HOME);
  };

  const openRestaurantSearch = () => {
    setSearchOpen(true);
    setActiveSubcategory(null);
  };

  const groupedItems = categories
    .map(category => {
      const categoryItems = filteredItems.filter(
        item => item.category === category,
      );
      const subcategories = [
        ...new Set(categoryItems.map(item => item.subcategory)),
      ];
      return { category, items: categoryItems, subcategories };
    })
    .filter(group => group.items.length > 0);

  const searchBar = (
    <View style={styles.searchBox}>
      <AppIcon name="search" size={22} color="#566476" />
      <TextInput
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder="What would you like to order"
        placeholderTextColor="#718096"
        editable={searchOpen}
        onPressIn={() => {
          if (!searchOpen) openRestaurantSearch();
        }}
        autoFocus={searchOpen && !searchQuery}
        returnKeyType="search"
        style={styles.searchInput}
        accessibilityLabel="Search restaurant menu"
      />
      {searchOpen ? (
        <Pressable
          onPress={() => setSearchQuery('')}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Clear search"
        >
          <AppIcon name="close" size={18} color={colors.textCharcoal} />
        </Pressable>
      ) : null}
    </View>
  );

  const renderMenuItem = item => (
    <MenuItemCard
      key={item.id}
      item={item}
      quantity={quantityFor(item)}
      onAdd={requestAdd}
      onSelectAdd={openQuantitySelection}
      onDecrement={value => decrementItem(lineIdFor(value))}
      onPressDetails={openDetails}
      onUnavailable={() => setNoticeType('item')}
    />
  );

  return (
    <View style={styles.root}>
      <StatusBar hidden />
      <RestaurantHeader
        onBack={handleBack}
        onPressDelivery={() => setNoticeType('delivery')}
        onPressHours={() => setNoticeType('closing')}
      />

      <ScrollView
        style={styles.menuScroll}
        contentContainerStyle={[
          styles.menuContent,
          { paddingBottom: Math.max(insets.bottom, spacing.lg) + 82 },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {searchBar}
        {!searchOpen ? (
          <VegFilter value={foodFilter} onChange={setFoodFilter} />
        ) : null}

        {!searchOpen ? (
          <>
            <View style={styles.sectionHeading}>
              <Text style={styles.sectionTitle}>Order Again</Text>
              <View style={styles.sectionRule} />
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.orderAgainList}
            >
              {ORDER_AGAIN_ITEMS.map(item => (
                <View key={item.id} style={styles.orderAgainCard}>
                  <Pressable
                    onPress={() => openDetails(item)}
                    accessibilityRole="button"
                    accessibilityLabel={`View ${item.name} details`}
                  >
                    <Image
                      source={item.image || ORDER_AGAIN_IMAGE}
                      style={styles.orderImage}
                      resizeMode="cover"
                    />
                  </Pressable>
                  <View style={styles.orderCopy}>
                    <View style={styles.orderTitleRow}>
                      <VegBadge isVeg />
                      <Text style={styles.orderTitle} numberOfLines={1}>
                        {item.name}
                      </Text>
                    </View>
                    <Text style={styles.orderDescription} numberOfLines={1}>
                      + Iced Venti, Hazelnut ...{' '}
                      <Text
                        style={styles.seeMore}
                        onPress={() => openDetails(item)}
                      >
                        See More
                      </Text>
                    </Text>
                    <View style={styles.orderBottomRow}>
                      <Text style={styles.orderPrice}>₹{item.price}</Text>
                      <Pressable
                        onPress={() => openQuantitySelection(item)}
                        style={styles.smallAdd}
                        accessibilityRole="button"
                        accessibilityLabel={`Add ${item.name}`}
                      >
                        <Text style={styles.smallAddText}>Add Item</Text>
                      </Pressable>
                    </View>
                  </View>
                </View>
              ))}
            </ScrollView>
          </>
        ) : (
          <View style={styles.searchHint}>
            {!searchQuery ? (
              <Text style={styles.hintText}>
                Search {restaurantName} menu items
              </Text>
            ) : null}
          </View>
        )}

        {!searchOpen ? (
          <View style={styles.foodHeading}>
            <Text style={styles.sectionTitle}>Food Menu</Text>
            <View style={styles.sectionRule} />
          </View>
        ) : null}

        {groupedItems.length ? (
          groupedItems.map(group => {
            const categoryKey = `category-${group.category}`;
            const categoryCollapsed = collapsedSections[categoryKey];
            return (
              <View key={group.category} style={styles.categoryCard}>
                <Pressable
                  onPress={() => toggleSection(categoryKey)}
                  style={styles.categoryHeader}
                  accessibilityRole="button"
                  accessibilityState={{ expanded: !categoryCollapsed }}
                >
                  <Text style={styles.categoryTitle}>{group.category}</Text>
                  <AppIcon
                    name={categoryCollapsed ? 'chevronDown' : 'chevronRight'}
                    size={15}
                    color={colors.textCharcoal}
                  />
                </Pressable>
                {!categoryCollapsed
                  ? group.subcategories.map(subcategory => {
                      const sectionKey = `${group.category}-${subcategory}`;
                      const sectionItems = group.items.filter(
                        item => item.subcategory === subcategory,
                      );
                      const sectionCollapsed = collapsedSections[sectionKey];
                      return (
                        <View key={sectionKey}>
                          <Pressable
                            onPress={() => toggleSection(sectionKey)}
                            style={styles.subcategoryHeader}
                            accessibilityRole="button"
                            accessibilityState={{ expanded: !sectionCollapsed }}
                          >
                            <Text style={styles.subcategoryTitle}>
                              {subcategory}
                            </Text>
                            <AppIcon
                              name={
                                sectionCollapsed
                                  ? 'chevronDown'
                                  : 'chevronRight'
                              }
                              size={15}
                              color={colors.textSecondary}
                            />
                          </Pressable>
                          {!sectionCollapsed
                            ? sectionItems.map(renderMenuItem)
                            : null}
                        </View>
                      );
                    })
                  : null}
              </View>
            );
          })
        ) : (
          <View style={styles.emptyResults}>
            <Text style={styles.emptyTitle}>
              {searchQuery
                ? 'No matching menu items'
                : 'No items in this category'}
            </Text>
            <Text style={styles.emptyDescription}>
              Try another search or choose a different food filter.
            </Text>
          </View>
        )}
      </ScrollView>

      {!searchOpen ? (
        <Pressable
          onPress={() => setCategorySheetVisible(true)}
          style={styles.floatingMenu}
          accessibilityRole="button"
          accessibilityLabel="Open menu categories"
        >
          <Text style={styles.floatingMenuText}>Menu</Text>
          <View style={styles.calendarIcon}>
            <View style={styles.calendarBindingLeft} />
            <View style={styles.calendarBindingRight} />
            <View style={styles.calendarRule} />
          </View>
        </Pressable>
      ) : null}

      <FloatingCartBar
        itemCount={totalCount}
        total={totalAmount}
        bottomInset={insets.bottom}
        onPress={() => setCartVisible(true)}
      />

      <MenuTabs
        visible={categorySheetVisible}
        categories={categories}
        onSelect={setActiveSubcategory}
        onClose={() => setCategorySheetVisible(false)}
      />
      <CustomiseSheet
        visible={Boolean(detailsItem)}
        item={detailsItem}
        mode="details"
        onClose={() => setDetailsItem(null)}
        onConfirmAdd={requestAdd}
      />
      <CustomiseSheet
        visible={Boolean(quantityItem)}
        item={quantityItem}
        mode="quantity"
        onClose={() => setQuantityItem(null)}
        onConfirmAdd={requestAdd}
      />
      <ClosedBanner
        visible={Boolean(noticeType)}
        type={noticeType}
        onClose={() => setNoticeType(null)}
        onStay={() => setNoticeType(null)}
        onExplore={() => {
          setNoticeType(null);
          navigation.navigate(ROUTES.HOME);
        }}
      />
      <ReplaceCartDialog
        visible={Boolean(pendingCart)}
        currentRestaurant={
          cartEntries.find(isDifferentRestaurant)?.restaurantName ||
          'another restaurant'
        }
        nextRestaurant={restaurantName}
        onConfirm={confirmReplaceCart}
        onCancel={dismissReplaceCart}
      />
      <BottomSheet
        visible={cartVisible}
        onClose={() => setCartVisible(false)}
        title="Your Cart"
      >
        <View style={styles.cartSheet}>
          {cartEntries.length ? (
            cartEntries.map(entry => (
              <View key={entry.id} style={styles.cartRow}>
                <View style={styles.cartLine}>
                  <Text style={styles.cartItemName}>
                    {entry.quantity} × {entry.name || entry.dishName}
                  </Text>
                  <Text style={styles.cartItemPrice}>
                    ₹{entry.price * entry.quantity}
                  </Text>
                </View>
                <View style={styles.cartControls}>
                  <Pressable
                    onPress={() => decrementItem(entry.id)}
                    accessibilityRole="button"
                    accessibilityLabel={`Remove one ${
                      entry.name || entry.dishName
                    }`}
                  >
                    <Text style={styles.cartControlText}>−</Text>
                  </Pressable>
                  <Text style={styles.cartQuantity}>{entry.quantity}</Text>
                  <Pressable
                    onPress={() => addItem(entry)}
                    accessibilityRole="button"
                    accessibilityLabel={`Add one ${
                      entry.name || entry.dishName
                    }`}
                  >
                    <Text style={styles.cartControlText}>+</Text>
                  </Pressable>
                </View>
              </View>
            ))
          ) : (
            <Text style={styles.emptyDescription}>Your cart is empty.</Text>
          )}
          {cartEntries.length ? (
            <View style={styles.cartTotal}>
              <Text style={styles.cartItemName}>Total</Text>
              <Text style={styles.cartTotalAmount}>₹{totalAmount}</Text>
            </View>
          ) : null}
        </View>
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FCF3EC',
  },
  menuScroll: {
    flex: 1,
    marginTop: -spacing.md,
    borderTopLeftRadius: radii.lg,
    borderTopRightRadius: radii.lg,
    backgroundColor: '#FCF3EC',
    overflow: 'hidden',
  },
  menuContent: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xl,
  },
  searchBox: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: '#D9D9DC',
    borderRadius: radii.sm,
    marginBottom: spacing.xs,
  },
  searchInput: {
    flex: 1,
    paddingVertical: spacing.sm,
    color: colors.textCharcoal,
    fontSize: 12,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    color: colors.textCharcoal,
    fontSize: 13.5,
    fontWeight: '600',
  },
  sectionRule: {
    flex: 1,
    height: 1,
    backgroundColor: '#E8DFD8',
  },
  orderAgainCard: {
    minHeight: 108,
    width: 298,
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: '#E8E2DF',
    backgroundColor: colors.white,
    marginRight: spacing.md,
  },
  orderAgainList: {
    paddingBottom: spacing.lg,
  },
  orderImage: {
    width: 80,
    height: 60,
    borderRadius: radii.sm,
    backgroundColor: '#F1E3D7',
  },
  orderCopy: {
    flex: 1,
    marginLeft: spacing.md,
  },
  orderTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  orderTitle: {
    flex: 1,
    color: colors.textCharcoal,
    fontSize: 13,
    fontWeight: '600',
  },
  orderDescription: {
    color: colors.textSecondary,
    fontSize: 11,
    marginTop: spacing.sm,
  },
  seeMore: {
    color: colors.textCharcoal,
    fontWeight: '600',
  },
  orderBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.md,
  },
  orderPrice: {
    color: colors.textCharcoal,
    fontSize: 13,
    fontWeight: '700',
  },
  smallAdd: {
    height: 32,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: radii.sm,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  smallAddText: {
    color: colors.primary,
    fontSize: 12,
  },
  foodHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  floatingMenu: {
    position: 'absolute',
    top: '84%',
    right: 14,
    width: 94,
    height: 40,
    borderRadius: 22,
    backgroundColor: '#FF5A45',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    elevation: 3,
  },
  floatingMenuText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '600',
  },
  calendarIcon: {
    width: 16,
    height: 16,
    borderWidth: 1.4,
    borderColor: colors.white,
    borderRadius: 2,
  },
  calendarBindingLeft: {
    position: 'absolute',
    top: -3,
    left: 3,
    width: 2,
    height: 4,
    backgroundColor: colors.white,
  },
  calendarBindingRight: {
    position: 'absolute',
    top: -3,
    right: 3,
    width: 2,
    height: 4,
    backgroundColor: colors.white,
  },
  calendarRule: {
    position: 'absolute',
    top: 4,
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: colors.white,
  },
  categoryCard: {
    marginBottom: spacing.md,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xs,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: '#E8E2DF',
    backgroundColor: colors.white,
  },
  categoryHeader: {
    minHeight: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryTitle: {
    color: colors.textCharcoal,
    fontSize: 13,
    fontWeight: '600',
  },
  subcategoryHeader: {
    minHeight: 38,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  subcategoryTitle: {
    color: colors.textCharcoal,
    fontSize: 12.5,
    fontWeight: '500',
  },
  searchHint: {
    minHeight: spacing.sm,
  },
  hintText: {
    color: colors.textSecondary,
    fontSize: 13,
    marginBottom: spacing.md,
  },
  emptyResults: {
    paddingVertical: spacing.xxl,
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: radii.md,
  },
  emptyTitle: {
    color: colors.textCharcoal,
    fontSize: 15,
    fontWeight: '600',
  },
  emptyDescription: {
    color: colors.textSecondary,
    textAlign: 'center',
    fontSize: 13,
    marginTop: spacing.sm,
  },
  cartSheet: {
    paddingBottom: spacing.md,
  },
  cartRow: {
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  cartLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cartItemName: {
    flex: 1,
    color: colors.textCharcoal,
    fontSize: 14,
    fontWeight: '600',
  },
  cartItemPrice: {
    color: colors.textCharcoal,
    fontSize: 14,
    fontWeight: '600',
  },
  cartControls: {
    alignSelf: 'flex-end',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginTop: spacing.xs,
  },
  cartControlText: {
    color: colors.primary,
    fontSize: 20,
  },
  cartQuantity: {
    color: colors.textCharcoal,
    fontSize: 14,
  },
  cartTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  cartTotalAmount: {
    color: colors.primary,
    fontSize: 15,
    fontWeight: '700',
  },
});
