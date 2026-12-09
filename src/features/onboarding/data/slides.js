export const ONBOARDING_SLIDES = [
  {
    id: 'track',
    titleParts: [
      { text: 'Track your\norder in ', highlight: false },
      { text: 'real\ntime', highlight: true },
    ],
    description:
      'Know exactly where your food is,\nfrom kitchen to your doorstep.',
    image: require('../../../../assets/onboarding/onboarding-track.jpg'),
    imageAspectRatio: 682 / 1024,
    bottomBleed: 20,
    isFinal: false,
  },
  {
    id: 'food',
    titleParts: [
      { text: 'Delicious\nfood, ', highlight: false },
      { text: 'at your\nfinger tip', highlight: true },
    ],
    description:
      'Explore your favorite\nrestaurants and cuisines,\nall in one place.',
    image: require('../../../../assets/onboarding/onboarding-food.jpg'),
    imageAspectRatio: 576 / 1024,
    bottomBleed: 20,
    isFinal: false,
  },
  {
    id: 'together',
    titleParts: [
      { text: 'Good food\nbrings people\n', highlight: false },
      { text: 'together', highlight: true },
    ],
    description:
      'Fresh meals, great restaurants\nand hassle free delivery.',
    image: require('../../../../assets/onboarding/onboarding-together.jpg'),
    imageAspectRatio: 682 / 1024,
    bottomBleed: 44,
    isFinal: true,
  },
];

export default ONBOARDING_SLIDES;
