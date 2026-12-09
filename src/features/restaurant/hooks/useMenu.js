import { useMemo, useState } from 'react';

const MENU_ITEMS = [
  {
    id: 'starbucks_caramel_macchiato',
    name: 'Caramel Macchiato',
    description: 'Some brief description will be here coming here...',
    price: 375,
    category: 'Beverages',
    subcategory: 'Iced',
    isVeg: true,
    available: true,
    customisable: true,
    image: require('../../../../assets/images/restaurant-reference-caramel.png'),
  },
  {
    id: 'starbucks_classic_iced_coffee',
    name: 'Classic Iced Coffee',
    description: 'Some brief description will be here coming here...',
    price: 375,
    category: 'Beverages',
    subcategory: 'Iced',
    isVeg: true,
    available: true,
    customisable: true,
    image: require('../../../../assets/images/restaurant-reference-iced-coffee.png'),
  },
  {
    id: 'starbucks_iced_americano',
    name: 'Iced Caffè Americano',
    description: 'Some brief description will be here coming here...',
    price: 375,
    category: 'Beverages',
    subcategory: 'Brew',
    isVeg: true,
    available: true,
    customisable: true,
    image: require('../../../../assets/images/restaurant-reference-americano.png'),
  },
  {
    id: 'starbucks_toffee_nut_cold_brew',
    name: 'Toffee Nut Crunch Cold Brew',
    description: 'Some brief description will be here coming here...',
    price: 375,
    category: 'Beverages',
    subcategory: 'Brew',
    isVeg: true,
    available: true,
    customisable: true,
    image: require('../../../../assets/images/restaurant-reference-toffee.png'),
  },
  {
    id: 'starbucks_unavailable_macchiato',
    name: 'Caramel Macchiato',
    description: 'Some brief description will be here coming here...',
    price: 375,
    category: 'Beverages',
    subcategory: 'Currently Unavailable',
    isVeg: true,
    available: false,
    customisable: true,
    image: require('../../../../assets/images/restaurant-reference-unavailable-caramel.png'),
  },
  {
    id: 'starbucks_unavailable_iced_coffee',
    name: 'Classic Iced Coffee',
    description: 'Some brief description will be here coming here...',
    price: 375,
    category: 'Beverages',
    subcategory: 'Currently Unavailable',
    isVeg: true,
    available: false,
    customisable: true,
    image: require('../../../../assets/images/restaurant-reference-unavailable-coffee.png'),
  },
  {
    id: 'starbucks_truffle_chocolate',
    name: 'Truffle Chocolate',
    description: 'Some brief description will be here coming here...',
    price: 375,
    category: 'Cakes',
    subcategory: 'Slices',
    isVeg: true,
    available: true,
    customisable: false,
    image: require('../../../../assets/images/restaurant-reference-caramel.png'),
  },
  {
    id: 'starbucks_latte_americano_search',
    name: 'Latte Americano',
    description: 'Some brief description will be here coming here...',
    price: 375,
    category: 'Beverages',
    subcategory: 'Iced',
    isVeg: true,
    available: true,
    customisable: true,
    searchOnly: true,
    image: require('../../../../assets/images/restaurant-reference-caramel.png'),
  },
  {
    id: 'starbucks_iced_latte_search',
    name: 'Iced Latte',
    description: 'Some brief description will be here coming here...',
    price: 375,
    category: 'Beverages',
    subcategory: 'Iced',
    isVeg: true,
    available: true,
    customisable: true,
    searchOnly: true,
    image: require('../../../../assets/images/restaurant-reference-iced-coffee.png'),
  },
].map(item => ({ ...item, restaurantMenuProduct: true }));

export function useMenu(query = '', foodFilter = 'All') {
  const [collapsedSections, setCollapsedSections] = useState({});
  const normalizedQuery = query.trim().toLowerCase();

  const items = useMemo(
    () =>
      MENU_ITEMS.filter(item => {
        const matchesQuery =
          !normalizedQuery ||
          `${item.name} ${item.description} ${item.category} ${item.subcategory}`
            .toLowerCase()
            .includes(normalizedQuery);
        const matchesSearchMode = normalizedQuery || !item.searchOnly;
        const matchesFoodFilter =
          foodFilter === 'All' ||
          (foodFilter === 'Veg' ? item.isVeg : !item.isVeg);
        return matchesQuery && matchesSearchMode && matchesFoodFilter;
      }),
    [foodFilter, normalizedQuery],
  );

  const categories = useMemo(
    () => [...new Set(MENU_ITEMS.map(item => item.category))],
    [],
  );

  const toggleSection = section => {
    setCollapsedSections(previous => ({
      ...previous,
      [section]: !previous[section],
    }));
  };

  return { items, categories, collapsedSections, toggleSection };
}

export { MENU_ITEMS };
