/**
 * Local mock data for the Qwickly Food & Beverages Home Screen.
 * Kept separate from UI components so backend APIs can replace it later.
 */

export const PROMO_BANNERS = [
  {
    id: 'banner_cravings',
    title: 'Answer To All\nYour Cravings',
    subtitle: 'Get flat 15% on your order',
    image: require('../../assets/images/banner-naan.png'),
  },
  {
    id: 'banner_feast',
    title: 'Freshly Made\nDelivered Fast',
    subtitle: 'Free delivery on orders above ₹199',
    image: require('../../assets/images/food-burger.jpg'),
  },
  {
    id: 'banner_pizza',
    title: 'Wood-Fired\nPizza Nights',
    subtitle: 'Flat ₹100 off on artisan pizzas',
    image: require('../../assets/images/cat-pizza.jpg'),
  },
  {
    id: 'banner_coffee',
    title: 'Brewed Fresh\nEvery Morning',
    subtitle: 'Save 20% on café favourites',
    image: require('../../assets/images/cat-biryani.png'),
  },
];

export const FOOD_CATEGORIES = [
  {
    id: 'cat_biryani_1',
    name: 'Biryani',
    filterKey: 'Biryani',
    image: require('../../assets/images/cat-biryani.png'),
  },
  {
    id: 'cat_chicken',
    name: 'Chicken',
    filterKey: 'Chicken',
    image: require('../../assets/images/cat-chicken.jpg'),
  },
  {
    id: 'cat_pizza',
    name: 'Pizza',
    filterKey: 'Pizza',
    image: require('../../assets/images/cat-pizza.jpg'),
  },
  {
    id: 'cat_burger',
    name: 'Burger',
    filterKey: 'Burger',
    image: require('../../assets/images/food-burger.jpg'),
  },
  {
    id: 'cat_biryani_2',
    name: 'Biryani',
    filterKey: 'Biryani',
    image: require('../../assets/images/cat-biryani.png'),
  },
];

export const FILTER_OPTIONS = [
  { id: 'filter', label: 'Filter', hasDropdown: false, hasFilterIcon: true },
  { id: 'sort', label: 'Sort', hasDropdown: true },
  { id: 'cuisines', label: 'Cuisines', hasDropdown: true },
  { id: 'ratings', label: 'Ratings 4.0+', hasDropdown: true },
  { id: 'distance', label: 'Distance', hasDropdown: true },
];

export const SORT_CHOICES = [
  { id: 'relevance', label: 'Relevance (Default)' },
  { id: 'rating', label: 'Rating: High to Low' },
  { id: 'delivery_time', label: 'Delivery Time: Fastest' },
  { id: 'price_low', label: 'Price: Low to High' },
];

export const CUISINE_CHOICES = [
  'All',
  'Biryani',
  'Chicken',
  'Pizza',
  'Burger',
  'Fast Food',
  'Beverages',
];

export const DISTANCE_CHOICES = [
  { id: 'any', label: 'Any Distance' },
  { id: '2km', label: 'Within 2 km', maxKm: 2 },
  { id: '5km', label: 'Within 5 km', maxKm: 5 },
];

export const ORDER_AGAIN_ITEMS = [
  {
    id: 'oa_1',
    restaurantName: 'The Spice Corridor',
    dishName: 'Cheese Burger',
    price: 275,
    isVeg: true,
    customisable: true,
    category: 'Burger',
    image: require('../../assets/images/food-burger.jpg'),
  },
  {
    id: 'oa_2',
    restaurantName: 'Third Wave',
    dishName: 'Vanilla Latte',
    price: 180,
    isVeg: true,
    customisable: false,
    category: 'Beverages',
    image: require('../../assets/images/food-latte.png'),
  },
  {
    id: 'oa_3',
    restaurantName: 'Pizza Bakery',
    dishName: 'Margherita Pizza',
    price: 345,
    isVeg: true,
    customisable: true,
    category: 'Pizza',
    image: require('../../assets/images/cat-pizza.jpg'),
  },
];

export const SPOTLIGHT_RESTAURANTS = [
  {
    id: 'sp_1',
    name: 'The Spice Corridor',
    rating: 4.5,
    priceForOne: 375,
    eta: '30 mins',
    etaMins: 30,
    distanceKm: 2.1,
    tags: ['BURGER', 'CHICKEN', 'FAST FOOD'],
    image: require('../../assets/images/restaurant-spice.jpg'),
  },
  {
    id: 'sp_2',
    name: 'Pizza Bakery',
    rating: 4.5,
    priceForOne: 375,
    eta: '30 mins',
    etaMins: 30,
    distanceKm: 3.4,
    tags: ['BURGER', 'CHICKEN', 'FAST FOOD'],
    image: require('../../assets/images/restaurant-pizza-spotlight.jpg'),
  },
  {
    id: 'sp_3',
    name: 'Third Wave',
    rating: 4.6,
    priceForOne: 250,
    eta: '20 mins',
    etaMins: 20,
    distanceKm: 1.5,
    tags: ['BEVERAGES', 'FAST FOOD'],
    image: require('../../assets/images/restaurant-third-wave.jpg'),
  },
];

export const OFFER_BANNERS = [
  {
    id: 'offer_1',
    text: 'Order from these restaurants and save 20% on your next order',
    bgColor: '#7A946E',
    accentColor: '#3E5E55',
    image: require('../../assets/images/cat-biryani.png'),
  },
  {
    id: 'offer_2',
    text: 'Flat 30% off on weekend combos from top rated kitchens',
    bgColor: '#D4724E',
    accentColor: '#A94D2D',
    image: require('../../assets/images/food-burger.jpg'),
  },
];

export const EXPLORE_RESTAURANTS = [
  {
    id: 'exp_1',
    name: 'Third Wave',
    categoryTag: 'FAST FOOD',
    priceForOne: 375,
    eta: '30 mins',
    etaMins: 30,
    rating: 4.5,
    distanceKm: 1.5,
    tags: ['FAST FOOD', 'BEVERAGES'],
    image: require('../../assets/images/restaurant-third-wave.jpg'),
  },
  {
    id: 'exp_2',
    name: 'Pizza Bakery',
    categoryTag: 'FAST FOOD',
    priceForOne: 375,
    eta: '30 mins',
    etaMins: 30,
    rating: 4.5,
    distanceKm: 3.4,
    tags: ['FAST FOOD', 'PIZZA'],
    image: require('../../assets/images/restaurant-pizza-explore.jpg'),
  },
  {
    id: 'exp_3',
    name: 'The Spice Corridor',
    categoryTag: 'FAST FOOD',
    priceForOne: 375,
    eta: '30 mins',
    etaMins: 30,
    rating: 4.5,
    distanceKm: 2.1,
    tags: ['FAST FOOD', 'BURGER', 'CHICKEN'],
    image: require('../../assets/images/restaurant-spice-explore.jpg'),
  },
];
