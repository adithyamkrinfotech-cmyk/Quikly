import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { colors } from '../../theme/colors';

const AUTH_LOGO_IMG = require('../../../assets/images/auth-logo.png');

/**
 * Pure React Native vector-style icon set (no emoji, no external font dependency).
 */
export function AppIcon({
  name,
  size = 20,
  color = colors.textCharcoal,
  showDot = false,
}) {
  const s = size;

  switch (name) {
    case 'pin': {
      const headSize = Math.round(s * 0.72);
      const innerSize = Math.round(s * 0.24);
      return (
        <View style={[styles.iconBox, { width: s, height: s }]}>
          <View
            style={[
              styles.pinHead,
              {
                width: headSize,
                height: headSize,
                borderRadius: headSize / 2,
                backgroundColor: color,
              },
            ]}
          >
            <View
              style={[
                styles.pinInner,
                {
                  width: innerSize,
                  height: innerSize,
                  borderRadius: innerSize / 2,
                },
              ]}
            />
          </View>
          <View
            style={[
              styles.pinTip,
              {
                borderTopColor: color,
                borderLeftWidth: headSize * 0.34,
                borderRightWidth: headSize * 0.34,
                borderTopWidth: s * 0.34,
              },
            ]}
          />
        </View>
      );
    }

    case 'chevronDown':
      return (
        <View style={[styles.iconBox, { width: s, height: s }]}>
          <View
            style={[
              styles.chevron,
              {
                width: s * 0.45,
                height: s * 0.45,
                borderColor: color,
                marginTop: -s * 0.14,
                transform: [{ rotate: '135deg' }],
              },
            ]}
          />
        </View>
      );

    case 'chevronLeft':
      return (
        <View style={[styles.iconBox, { width: s, height: s }]}>
          <View
            style={[
              styles.chevron,
              {
                width: s * 0.48,
                height: s * 0.48,
                borderColor: color,
                marginLeft: s * 0.15,
                transform: [{ rotate: '-135deg' }],
              },
            ]}
          />
        </View>
      );

    case 'chevronRight':
      return (
        <View style={[styles.iconBox, { width: s, height: s }]}>
          <View
            style={[
              styles.chevron,
              {
                width: s * 0.42,
                height: s * 0.42,
                borderColor: color,
                marginRight: s * 0.12,
                transform: [{ rotate: '45deg' }],
              },
            ]}
          />
        </View>
      );

    case 'search': {
      const ring = Math.round(s * 0.68);
      return (
        <View style={[styles.iconBox, { width: s, height: s }]}>
          <View
            style={[
              styles.searchRing,
              {
                width: ring,
                height: ring,
                borderRadius: ring / 2,
                borderColor: color,
              },
            ]}
          />
          <View
            style={[
              styles.searchHandle,
              {
                width: s * 0.34,
                backgroundColor: color,
              },
            ]}
          />
        </View>
      );
    }

    case 'bell':
      return (
        <View style={[styles.iconBox, { width: s, height: s }]}>
          <View
            style={[
              styles.bellDome,
              {
                width: s * 0.62,
                height: s * 0.56,
                borderTopLeftRadius: s * 0.31,
                borderTopRightRadius: s * 0.31,
                borderColor: color,
              },
            ]}
          />
          <View
            style={[
              styles.bellRim,
              {
                width: s * 0.78,
                backgroundColor: color,
              },
            ]}
          />
          <View
            style={[
              styles.bellClapper,
              {
                width: s * 0.22,
                height: s * 0.14,
                borderBottomLeftRadius: s * 0.12,
                borderBottomRightRadius: s * 0.12,
                backgroundColor: color,
              },
            ]}
          />
          {showDot ? <View style={styles.bellDot} /> : null}
        </View>
      );

    case 'close':
      return (
        <View style={[styles.iconBox, { width: s, height: s }]}>
          <View
            style={[
              styles.crossBar,
              styles.crossBarPos,
              { width: s * 0.68, backgroundColor: color },
            ]}
          />
          <View
            style={[
              styles.crossBar,
              styles.crossBarNeg,
              { width: s * 0.68, backgroundColor: color },
            ]}
          />
        </View>
      );

    case 'crosshair': {
      const ring = Math.round(s * 0.62);
      const center = Math.round(s * 0.22);
      return (
        <View style={[styles.iconBox, { width: s, height: s }]}>
          <View
            style={[
              styles.crosshairRing,
              {
                width: ring,
                height: ring,
                borderRadius: ring / 2,
                borderColor: color,
              },
            ]}
          >
            <View
              style={[
                styles.crosshairCenter,
                {
                  width: center,
                  height: center,
                  borderRadius: center / 2,
                  backgroundColor: color,
                },
              ]}
            />
          </View>
          <View
            style={[
              styles.tickV,
              styles.tickTop,
              { height: s * 0.2, backgroundColor: color },
            ]}
          />
          <View
            style={[
              styles.tickV,
              styles.tickBottom,
              { height: s * 0.2, backgroundColor: color },
            ]}
          />
          <View
            style={[
              styles.tickH,
              styles.tickLeft,
              { width: s * 0.2, backgroundColor: color },
            ]}
          />
          <View
            style={[
              styles.tickH,
              styles.tickRight,
              { width: s * 0.2, backgroundColor: color },
            ]}
          />
        </View>
      );
    }

    case 'map':
      return (
        <View style={[styles.iconBox, { width: s, height: s }]}>
          <View style={[styles.mapWrap, { width: s * 0.84, height: s * 0.7 }]}>
            <View style={[styles.mapPanel, { borderColor: color }]} />
            <View
              style={[
                styles.mapPanel,
                styles.mapPanelMid,
                { borderColor: color },
              ]}
            />
            <View style={[styles.mapPanel, { borderColor: color }]} />
          </View>
        </View>
      );

    case 'clock':
      return (
        <View style={[styles.iconBox, { width: s, height: s }]}>
          <View
            style={[
              styles.clockFace,
              {
                width: s * 0.82,
                height: s * 0.82,
                borderRadius: s * 0.41,
                borderColor: color,
              },
            ]}
          >
            <View
              style={[
                styles.clockHandV,
                {
                  height: s * 0.24,
                  backgroundColor: color,
                  marginBottom: s * 0.14,
                },
              ]}
            />
            <View
              style={[
                styles.clockHandH,
                {
                  width: s * 0.2,
                  backgroundColor: color,
                  left: s * 0.36,
                },
              ]}
            />
          </View>
        </View>
      );

    case 'cart':
      return (
        <View style={[styles.iconBox, { width: s, height: s }]}>
          <View
            style={[
              styles.cartHandle,
              {
                width: s * 0.22,
                borderColor: color,
              },
            ]}
          />
          <View
            style={[
              styles.cartBasket,
              {
                width: s * 0.68,
                height: s * 0.42,
                borderColor: color,
                left: s * 0.2,
                top: s * 0.22,
              },
            ]}
          />
          <View
            style={[
              styles.cartWheel,
              { backgroundColor: color, left: s * 0.28 },
            ]}
          />
          <View
            style={[
              styles.cartWheel,
              { backgroundColor: color, right: s * 0.14 },
            ]}
          />
        </View>
      );

    case 'edit':
      return (
        <View style={[styles.iconBox, { width: s, height: s }]}>
          <View
            style={[
              styles.editBox,
              {
                width: s * 0.72,
                height: s * 0.72,
                borderColor: color,
              },
            ]}
          />
          <View
            style={[
              styles.editPencil,
              {
                width: s * 0.56,
                backgroundColor: color,
                borderColor: colors.white,
              },
            ]}
          />
        </View>
      );

    case 'info':
      return (
        <View style={[styles.iconBox, { width: s, height: s }]}>
          <View
            style={[
              styles.infoCircle,
              {
                width: s * 0.88,
                height: s * 0.88,
                borderRadius: s * 0.44,
                borderColor: color,
              },
            ]}
          >
            <View style={[styles.infoDot, { backgroundColor: color }]} />
            <View style={[styles.infoStem, { backgroundColor: color }]} />
          </View>
        </View>
      );

    case 'checkCircle':
      return (
        <View style={[styles.iconBox, { width: s, height: s }]}>
          <View
            style={[
              styles.checkCircleOuter,
              {
                width: s * 0.9,
                height: s * 0.9,
                borderRadius: s * 0.45,
                backgroundColor: color,
              },
            ]}
          >
            <View
              style={[
                styles.checkCircleTick,
                {
                  width: s * 0.42,
                  height: s * 0.23,
                },
              ]}
            />
          </View>
        </View>
      );

    case 'filter':
      return (
        <View style={[styles.iconBox, { width: s, height: s }]}>
          <View style={[styles.filterBar, { top: s * 0.28, width: s * 0.78, backgroundColor: color }]} />
          <View style={[styles.filterKnob, { top: s * 0.21, left: s * 0.2, borderColor: color }]} />
          <View style={[styles.filterBar, { bottom: s * 0.28, width: s * 0.78, backgroundColor: color }]} />
          <View style={[styles.filterKnob, { bottom: s * 0.21, right: s * 0.2, borderColor: color }]} />
        </View>
      );

    case 'heart':
    case 'heartFilled': {
      const filled = name === 'heartFilled';
      const lobe = s * 0.34;
      return (
        <View style={[styles.iconBox, { width: s, height: s }]}>
          <View
            style={[
              styles.heartSquare,
              {
                width: lobe * 1.45,
                height: lobe * 1.45,
                backgroundColor: filled ? color : 'transparent',
                borderColor: color,
                borderWidth: filled ? 0 : 1.6,
              },
            ]}
          />
          <View
            style={[
              styles.heartLobe,
              {
                width: lobe * 1.45,
                height: lobe * 1.45,
                borderRadius: lobe,
                left: s * 0.14,
                top: s * 0.18,
                backgroundColor: filled ? color : 'transparent',
                borderColor: color,
                borderWidth: filled ? 0 : 1.6,
              },
            ]}
          />
          <View
            style={[
              styles.heartLobe,
              {
                width: lobe * 1.45,
                height: lobe * 1.45,
                borderRadius: lobe,
                right: s * 0.14,
                top: s * 0.18,
                backgroundColor: filled ? color : 'transparent',
                borderColor: color,
                borderWidth: filled ? 0 : 1.6,
              },
            ]}
          />
        </View>
      );
    }

    case 'star':
      return (
        <View style={[styles.iconBox, { width: s, height: s }]}>
          <View
            style={[
              styles.starTriangleUp,
              {
                borderLeftWidth: s * 0.36,
                borderRightWidth: s * 0.36,
                borderBottomWidth: s * 0.62,
                borderBottomColor: color,
              },
            ]}
          />
          <View
            style={[
              styles.starTriangleDown,
              {
                borderLeftWidth: s * 0.36,
                borderRightWidth: s * 0.36,
                borderTopWidth: s * 0.62,
                borderTopColor: color,
              },
            ]}
          />
        </View>
      );

    case 'home':
      return (
        <View style={[styles.iconBox, { width: s, height: s }]}>
          <View
            style={[
              styles.homeRoof,
              {
                width: s * 0.56,
                height: s * 0.56,
                borderColor: color,
              },
            ]}
          />
          <View
            style={[
              styles.homeBody,
              {
                width: s * 0.62,
                height: s * 0.42,
                borderColor: color,
              },
            ]}
          />
        </View>
      );

    case 'user':
      return (
        <View style={[styles.iconBox, { width: s, height: s }]}>
          <View
            style={[
              styles.userHead,
              {
                width: s * 0.36,
                height: s * 0.36,
                borderRadius: s * 0.18,
                borderColor: color,
              },
            ]}
          />
          <View
            style={[
              styles.userShoulders,
              {
                width: s * 0.66,
                height: s * 0.32,
                borderTopLeftRadius: s * 0.33,
                borderTopRightRadius: s * 0.33,
                borderColor: color,
              },
            ]}
          />
        </View>
      );

    default:
      return null;
  }
}

/**
 * Coral-red cloche-with-speed-lines Qwikly auth logo matching the Figma screens.
 */
export function ClocheLogo({ size = 128 }) {
  const width = size;
  const height = Math.round(size * (682 / 1024));
  return (
    <Image
      source={AUTH_LOGO_IMG}
      resizeMode="contain"
      style={{ width, height }}
      accessibilityLabel="Qwikly dish emblem"
      accessibilityIgnoresInvertColors
    />
  );
}

export function VegBadge({ isVeg = true }) {
  const accent = isVeg ? colors.vegGreen : colors.primaryDark;
  return (
    <View style={[styles.vegOuter, { borderColor: accent }]}>
      <View style={[styles.vegDot, { backgroundColor: accent }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  iconBox: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  pinHead: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinInner: {
    backgroundColor: colors.white,
  },
  pinTip: {
    width: 0,
    height: 0,
    marginTop: -3,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
  chevron: {
    borderTopWidth: 2,
    borderRightWidth: 2,
  },
  searchRing: {
    borderWidth: 1.8,
    position: 'absolute',
    top: 1,
    left: 1,
  },
  searchHandle: {
    height: 1.8,
    borderRadius: 1,
    position: 'absolute',
    bottom: 3,
    right: 1,
    transform: [{ rotate: '45deg' }],
  },
  bellDome: {
    borderWidth: 1.7,
    borderBottomWidth: 0,
    marginTop: 2,
  },
  bellRim: {
    height: 1.8,
    borderRadius: 1,
  },
  bellClapper: {},
  bellDot: {
    position: 'absolute',
    top: 1,
    right: 2,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
  },
  crossBar: {
    position: 'absolute',
    height: 1.8,
    borderRadius: 1,
  },
  crossBarPos: {
    transform: [{ rotate: '45deg' }],
  },
  crossBarNeg: {
    transform: [{ rotate: '-45deg' }],
  },
  crosshairRing: {
    borderWidth: 1.6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  crosshairCenter: {},
  tickV: {
    position: 'absolute',
    width: 1.6,
  },
  tickH: {
    position: 'absolute',
    height: 1.6,
  },
  tickTop: {
    top: 0,
  },
  tickBottom: {
    bottom: 0,
  },
  tickLeft: {
    left: 0,
  },
  tickRight: {
    right: 0,
  },
  mapWrap: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  mapPanel: {
    flex: 1,
    borderWidth: 1.4,
    borderRadius: 1.5,
  },
  mapPanelMid: {
    marginHorizontal: -1,
    transform: [{ skewY: '-10deg' }],
  },
  clockFace: {
    borderWidth: 1.4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clockHandV: {
    width: 1.4,
  },
  clockHandH: {
    position: 'absolute',
    height: 1.4,
  },
  vegOuter: {
    width: 14,
    height: 14,
    borderWidth: 1.4,
    borderRadius: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vegDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  cartHandle: {
    position: 'absolute',
    left: 1,
    top: 2,
    height: 4,
    borderTopWidth: 1.7,
    borderRightWidth: 1.7,
  },
  cartBasket: {
    position: 'absolute',
    borderWidth: 1.7,
    borderRadius: 2,
    transform: [{ skewX: '-10deg' }],
  },
  cartWheel: {
    position: 'absolute',
    bottom: 2,
    width: 3.5,
    height: 3.5,
    borderRadius: 1.75,
  },
  editBox: {
    borderWidth: 1.5,
    borderRadius: 3,
    position: 'absolute',
    bottom: 2,
    left: 2,
  },
  editPencil: {
    position: 'absolute',
    top: 4,
    right: 2,
    height: 3.2,
    borderRadius: 1.5,
    borderWidth: 0.6,
    transform: [{ rotate: '-45deg' }],
  },
  infoCircle: {
    borderWidth: 1.4,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 1.5,
  },
  infoDot: {
    width: 2,
    height: 2,
    borderRadius: 1,
  },
  infoStem: {
    width: 1.8,
    height: 5.5,
    borderRadius: 1,
  },
  checkCircleOuter: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkCircleTick: {
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: colors.white,
    marginTop: -2,
    transform: [{ rotate: '-45deg' }],
  },
  filterBar: {
    position: 'absolute',
    height: 1.8,
    borderRadius: 1,
  },
  filterKnob: {
    position: 'absolute',
    width: 5,
    height: 5,
    borderRadius: 2.5,
    borderWidth: 1.6,
    backgroundColor: colors.authCoral,
  },
  heartSquare: {
    position: 'absolute',
    bottom: 2,
    transform: [{ rotate: '45deg' }],
  },
  heartLobe: {
    position: 'absolute',
  },
  starTriangleUp: {
    width: 0,
    height: 0,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    marginTop: -2,
  },
  starTriangleDown: {
    width: 0,
    height: 0,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    position: 'absolute',
    bottom: 1,
  },
  homeRoof: {
    borderTopWidth: 1.8,
    borderLeftWidth: 1.8,
    transform: [{ rotate: '45deg' }],
    marginBottom: -5,
  },
  homeBody: {
    borderWidth: 1.8,
    borderTopWidth: 0,
    borderBottomLeftRadius: 2,
    borderBottomRightRadius: 2,
  },
  userHead: {
    borderWidth: 1.7,
    marginBottom: 2,
  },
  userShoulders: {
    borderWidth: 1.7,
    borderBottomWidth: 0,
  },
});

export default AppIcon;
