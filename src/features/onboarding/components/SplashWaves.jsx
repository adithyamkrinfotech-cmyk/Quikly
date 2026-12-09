import React from 'react';
import {
  Animated,
  Image,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';

const WAVES_IMAGE = require('../../../../assets/onboarding/splash-waves.png');
const WAVES_ASPECT_RATIO = 1350 / 1242;

/**
 * Layered organic coral-to-deep-red wave shapes anchored to the bottom of the Splash screen.
 */
export function SplashWaves({ animatedStyle }) {
  const { width, height } = useWindowDimensions();
  const waveHeight = Math.min(width * WAVES_ASPECT_RATIO, height * 0.52);

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.container,
        { width, height: waveHeight },
        animatedStyle,
      ]}
    >
      <Image
        source={WAVES_IMAGE}
        resizeMode="stretch"
        style={styles.waveImage}
        accessibilityIgnoresInvertColors
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
  },
  waveImage: {
    width: '100%',
    height: '100%',
  },
});

export default SplashWaves;
