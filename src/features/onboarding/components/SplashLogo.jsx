import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors } from '../../../theme/colors';

function PulseSegment({ x1, y1, x2, y2, thickness = 5.6, color = colors.white }) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const length = Math.hypot(dx, dy) + thickness * 0.45;
  const angle = Math.atan2(dy, dx);
  const cx = (x1 + x2) / 2;
  const cy = (y1 + y2) / 2;

  return (
    <View
      style={[
        styles.segment,
        {
          left: cx - length / 2,
          top: cy - thickness / 2,
          width: length,
          height: thickness,
          borderRadius: thickness / 2,
          backgroundColor: color,
          transform: [{ rotate: `${angle}rad` }],
        },
      ]}
    />
  );
}

/**
 * Qwikly stopwatch-with-pulse white brand emblem.
 */
export function SplashLogo({ size = 76 }) {
  const scale = size / 76;
  const innerSize = 62;

  return (
    <View
      style={[styles.wrapper, { transform: [{ scale }] }]}
      accessibilityLabel="Qwikly logo"
    >
      {/* Top stopwatch button */}
      <View style={styles.crownCap} />

      {/* Circular stopwatch body with diagonal side button and inner pulse */}
      <View style={styles.circleWrap}>
        <View style={styles.sideButton} />
        <View style={styles.circle}>
          <View style={[styles.pulseBox, { width: innerSize, height: innerSize }]}>
            <PulseSegment x1={0} y1={32} x2={14} y2={32} />
            <PulseSegment x1={14} y1={32} x2={26} y2={17} />
            <PulseSegment x1={26} y1={17} x2={38} y2={45} />
            <PulseSegment x1={38} y1={45} x2={48} y2={32} />
            <PulseSegment x1={48} y1={32} x2={62} y2={32} />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  crownCap: {
    width: 24,
    height: 6,
    borderRadius: 1.5,
    backgroundColor: colors.white,
    marginBottom: 4,
  },
  circleWrap: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sideButton: {
    position: 'absolute',
    top: 4,
    right: 3,
    width: 11,
    height: 5.5,
    borderRadius: 1.5,
    backgroundColor: colors.white,
    transform: [{ rotate: '45deg' }],
  },
  circle: {
    width: 74,
    height: 74,
    borderRadius: 37,
    borderWidth: 6.5,
    borderColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  pulseBox: {
    position: 'relative',
  },
  segment: {
    position: 'absolute',
  },
});

export default SplashLogo;
