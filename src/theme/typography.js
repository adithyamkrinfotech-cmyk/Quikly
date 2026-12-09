import { Platform } from 'react-native';

export const fontWeights = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  extrabold: '800',
};

export const typography = {
  brandTitle: {
    fontSize: 30,
    lineHeight: 36,
    fontWeight: fontWeights.bold,
    letterSpacing: -0.4,
  },
  brandTagline: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: fontWeights.medium,
    letterSpacing: 0.1,
  },
  heroTitle: {
    fontSize: 32,
    lineHeight: 38,
    fontWeight: fontWeights.bold,
    letterSpacing: -0.6,
  },
  heroTitleCompact: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: fontWeights.bold,
    letterSpacing: -0.5,
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: fontWeights.regular,
  },
  button: {
    fontSize: 16,
    lineHeight: 20,
    fontWeight: fontWeights.semibold,
    letterSpacing: 0.1,
  },
  link: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: fontWeights.semibold,
  },
  caption: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: fontWeights.regular,
  },
  fontFamily: Platform.select({
    ios: 'System',
    android: 'sans-serif',
    default: 'System',
  }),
};

export default typography;
