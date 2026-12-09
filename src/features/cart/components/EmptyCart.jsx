import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const EmptyCart = ({ onRestoreDemoCart, onBrowseMenu }) => {
  return (
    <View style={styles.container}>
      <View style={styles.illustrationWrap}>
        <View style={styles.basketHandle} />
        <View style={styles.basketRim} />
        <View style={styles.basketBody}>
          <View style={styles.basketLineLeft} />
          <View style={styles.basketLineCenter} />
          <View style={styles.basketLineRight} />
        </View>
        <View style={styles.basketShadow} />
      </View>
      <Text style={styles.title}>No Items Added to Cart</Text>
      <Text style={styles.subtitle}>
        Your cart is empty. Add something from the menu
      </Text>

      {onBrowseMenu ? (
        <Pressable onPress={onBrowseMenu} style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Explore Restaurants</Text>
        </Pressable>
      ) : null}

      {onRestoreDemoCart ? (
        <Pressable
          onPress={onRestoreDemoCart}
          style={[
            styles.secondaryButton,
            !onBrowseMenu && styles.primaryButton,
          ]}
        >
          <Text style={styles.secondaryButtonText}>Restore Sample Items</Text>
        </Pressable>
      ) : null}
    </View>
  );
};

export default EmptyCart;

const styles = StyleSheet.create({
  container: {
    minHeight: 520,
    paddingTop: 140,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  illustrationWrap: {
    width: 150,
    height: 100,
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginBottom: 24,
  },
  basketShadow: {
    position: 'absolute',
    bottom: 0,
    width: 120,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#F3D8C8',
  },
  basketHandle: {
    position: 'absolute',
    top: 4,
    width: 82,
    height: 66,
    borderWidth: 3,
    borderBottomWidth: 0,
    borderColor: '#D88A69',
    borderTopLeftRadius: 44,
    borderTopRightRadius: 44,
  },
  basketRim: {
    position: 'absolute',
    bottom: 56,
    width: 126,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D88A69',
  },
  basketBody: {
    width: 112,
    height: 68,
    borderWidth: 3,
    borderTopWidth: 0,
    borderColor: '#D88A69',
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
    backgroundColor: '#FFF7F1',
    zIndex: 2,
  },
  basketLineLeft: {
    position: 'absolute',
    left: 28,
    top: 4,
    width: 3,
    height: 54,
    backgroundColor: '#D88A69',
  },
  basketLineCenter: {
    position: 'absolute',
    left: 54,
    top: 4,
    width: 3,
    height: 54,
    backgroundColor: '#D88A69',
  },
  basketLineRight: {
    position: 'absolute',
    right: 28,
    top: 4,
    width: 3,
    height: 54,
    backgroundColor: '#D88A69',
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1F1F1F',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13.5,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 19,
    marginBottom: 18,
  },
  primaryButton: {
    backgroundColor: '#F05236',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 14.5,
    fontWeight: '600',
  },
  secondaryButton: {
    marginTop: 10,
    paddingHorizontal: 24,
    paddingVertical: 11,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#F05236',
    width: '100%',
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#F05236',
    fontSize: 14,
    fontWeight: '600',
  },
});
