import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const NoOffersIllustration = () => {
  return (
    <View style={styles.wrapper}>
      <View style={styles.softHalo} />

      <View style={styles.warningBadge}>
        <View style={styles.warningTriangle} />
        <Text style={styles.warningExclamation}>!</Text>
      </View>

      <View style={styles.sceneRow}>
        {/* Left Iced Drink Cup */}
        <View style={styles.cupGroup}>
          <View style={styles.straw} />
          <View style={styles.cupLid} />
          <View style={styles.cupBody}>
            <View style={styles.cupShine} />
          </View>
        </View>

        {/* Center Paper Takeout Bag */}
        <View style={styles.bagGroup}>
          <View style={styles.bagTopFold} />
          <View style={styles.bagBody} />
        </View>

        {/* Right Food Box */}
        <View style={styles.boxGroup}>
          <View style={styles.boxLid} />
          <View style={styles.boxBody} />
        </View>
      </View>
    </View>
  );
};

export default NoOffersIllustration;

const styles = StyleSheet.create({
  wrapper: {
    width: 140,
    height: 112,
    alignItems: 'center',
    justifyContent: 'flex-end',
    position: 'relative',
  },
  softHalo: {
    position: 'absolute',
    bottom: 6,
    width: 118,
    height: 76,
    borderRadius: 38,
    backgroundColor: 'rgba(244, 211, 188, 0.35)',
  },
  warningBadge: {
    position: 'absolute',
    top: 2,
    alignItems: 'center',
    justifyContent: 'center',
    width: 28,
    height: 24,
    zIndex: 5,
  },
  warningTriangle: {
    width: 0,
    height: 0,
    borderLeftWidth: 14,
    borderRightWidth: 14,
    borderBottomWidth: 24,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#F5B82E',
  },
  warningExclamation: {
    position: 'absolute',
    top: 6,
    fontSize: 13,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  sceneRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginBottom: 8,
  },
  cupGroup: {
    alignItems: 'center',
    marginRight: -6,
    zIndex: 3,
  },
  straw: {
    width: 2.5,
    height: 14,
    backgroundColor: '#D6D7E2',
    transform: [{ rotate: '-18deg' }],
    marginBottom: -2,
    marginRight: 6,
  },
  cupLid: {
    width: 26,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#D6D7E2',
  },
  cupBody: {
    width: 22,
    height: 36,
    backgroundColor: '#2A2C4A',
    borderBottomLeftRadius: 5,
    borderBottomRightRadius: 5,
    overflow: 'hidden',
    paddingLeft: 4,
    paddingTop: 5,
  },
  cupShine: {
    width: 3,
    height: 22,
    borderRadius: 1.5,
    backgroundColor: 'rgba(255,255,255,0.22)',
  },
  bagGroup: {
    alignItems: 'center',
    zIndex: 2,
  },
  bagTopFold: {
    width: 38,
    height: 12,
    backgroundColor: '#E59B70',
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },
  bagBody: {
    width: 44,
    height: 46,
    backgroundColor: '#F2B995',
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
  },
  boxGroup: {
    alignItems: 'center',
    marginLeft: -8,
    zIndex: 4,
  },
  boxLid: {
    width: 38,
    height: 8,
    backgroundColor: '#F07564',
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  boxBody: {
    width: 34,
    height: 18,
    backgroundColor: '#E35647',
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
  },
});
