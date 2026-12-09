import React, { useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import QuantityStepper from './QuantityStepper';

function VegIndicator({ isVeg = true }) {
  const color = isVeg ? '#2E8B57' : '#D32F2F';
  return (
    <View style={[styles.vegBox, { borderColor: color }]}>
      <View style={[styles.vegDot, { backgroundColor: color }]} />
    </View>
  );
}

const CartItemRow = ({
  item,
  onIncrease,
  onDecrease,
  onPressCustomize,
  showDivider = false,
}) => {
  const [expanded, setExpanded] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const customisationText = expanded
    ? item.customisationFull || item.customisationShort
    : item.customisationShort;

  const handleSeeMorePress = () => {
    if (onPressCustomize) {
      onPressCustomize(item);
      return;
    }
    setExpanded(prev => !prev);
  };

  return (
    <View style={[styles.container, showDivider && styles.divider]}>
      <View style={styles.imageWrapper}>
        {item.imageUri && !imageFailed ? (
          <Image
            source={{ uri: item.imageUri }}
            style={styles.image}
            resizeMode="cover"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <View style={styles.imageFallback}>
            <Text style={styles.imageFallbackText}>
              {item.name?.slice(0, 2).toUpperCase() || 'QK'}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.details}>
        <View style={styles.titleRow}>
          <VegIndicator isVeg={item.isVeg !== false} />
          <Text style={styles.name} numberOfLines={1}>
            {item.name}
          </Text>
        </View>

        {customisationText ? (
          <View style={styles.customisationRow}>
            <Text
              style={styles.customisationText}
              numberOfLines={expanded ? 3 : 1}
            >
              {customisationText}{' '}
              <Text style={styles.seeMore} onPress={handleSeeMorePress}>
                {onPressCustomize || !expanded ? 'See More' : 'See Less'}
              </Text>
            </Text>
          </View>
        ) : null}

        <View style={styles.bottomRow}>
          <Text style={styles.price}>₹ {item.price}</Text>
          <QuantityStepper
            quantity={item.quantity}
            onDecrease={onDecrease}
            onIncrease={onIncrease}
          />
        </View>
      </View>
    </View>
  );
};

export default CartItemRow;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingVertical: 14,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: '#F2ECE7',
  },
  imageWrapper: {
    width: 76,
    height: 76,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#F5EDE6',
    marginRight: 12,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5E4D7',
  },
  imageFallbackText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#A15C38',
  },
  details: {
    flex: 1,
    justifyContent: 'space-between',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  vegBox: {
    width: 14,
    height: 14,
    borderWidth: 1.3,
    borderRadius: 3,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  vegDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  name: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: '#1F1F1F',
  },
  customisationRow: {
    marginTop: 4,
  },
  customisationText: {
    fontSize: 12,
    lineHeight: 16,
    color: '#7A7A7A',
  },
  seeMore: {
    fontSize: 12,
    fontWeight: '600',
    color: '#222222',
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  price: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F1F1F',
  },
});
