import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import { Screen } from '../src/components/layout/Screen';
import { ROUTES } from '../src/constants/routes';
import { SplashLogo } from '../src/features/onboarding/components/SplashLogo';
import { SplashWaves } from '../src/features/onboarding/components/SplashWaves';
import { colors } from '../src/theme/colors';
import { spacing } from '../src/theme/spacing';
import { typography } from '../src/theme/typography';

const SPLASH_DURATION_MS = 2000;

/**
 * Screen 1: Qwikly Splash Screen.
 * Displays brand emblem, name, tagline, and layered red waves, then routes to onboarding.
 */
export default function SplashScreen() {
  const navigation = useNavigation();
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(0.86)).current;
  const wavesTranslateY = useRef(new Animated.Value(28)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 450,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.spring(logoScale, {
        toValue: 1,
        friction: 7,
        tension: 65,
        useNativeDriver: true,
      }),
      Animated.timing(wavesTranslateY, {
        toValue: 0,
        duration: 550,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => {
      navigation.replace(ROUTES.ONBOARDING);
    }, SPLASH_DURATION_MS);

    return () => clearTimeout(timer);
  }, [logoOpacity, logoScale, wavesTranslateY, navigation]);

  return (
    <Screen
      backgroundColor={colors.primary}
      statusBarColor={colors.primary}
      barStyle="light-content"
      edges={['top']}
    >
      <View style={styles.container}>
        <Animated.View
          style={[
            styles.brandBlock,
            {
              opacity: logoOpacity,
              transform: [{ scale: logoScale }],
            },
          ]}
        >
          <SplashLogo size={72} />
          <Text style={styles.companyName}>Qwikly</Text>
          <Text style={styles.tagline}>Good Food. On Time.</Text>
        </Animated.View>

        <SplashWaves
          animatedStyle={{ transform: [{ translateY: wavesTranslateY }] }}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandBlock: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 96,
    zIndex: 2,
  },
  companyName: {
    ...typography.brandTitle,
    color: colors.white,
    marginTop: spacing.lg,
  },
  tagline: {
    ...typography.brandTagline,
    color: colors.white,
    opacity: 0.94,
    marginTop: spacing.xs,
  },
});
