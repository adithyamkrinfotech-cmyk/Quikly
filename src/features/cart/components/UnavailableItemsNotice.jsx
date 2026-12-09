import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function UnavailableBasketIllustration() {
  return (
    <View style={styles.illustrationWrap}>
      <View style={styles.softHalo} />

      <View style={styles.warningBadge}>
        <View style={styles.warningTriangle} />
        <Text style={styles.warningExclamation}>!</Text>
      </View>

      <View style={styles.potScene}>
        <View style={styles.ladleStick} />
        <View style={styles.potRimRow}>
          <View style={styles.sideHandle} />
          <View style={styles.potRim} />
          <View style={styles.sideHandle} />
        </View>
        <View style={styles.potBody} />
      </View>
    </View>
  );
}

const UnavailableItemsNotice = ({
  visible = false,
  unavailableCount = 0,
  eligibleCount = 0,
  onProceedToPayment,
  onSelectDifferentItems,
  onExploreRestaurants,
  onRemoveUnavailable,
  onClose,
}) => {
  const insets = useSafeAreaInsets();
  const isOpen = visible && unavailableCount > 0;
  const hasEligibleItems = eligibleCount > 0;
  const [rendered, setRendered] = useState(isOpen);
  const slideAnim = useRef(new Animated.Value(isOpen ? 0 : 1)).current;
  const fadeAnim = useRef(new Animated.Value(isOpen ? 1 : 0)).current;

  useEffect(() => {
    if (isOpen) {
      setRendered(true);
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 220,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: false,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 240,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]).start();
    } else if (rendered) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 180,
          easing: Easing.in(Easing.cubic),
          useNativeDriver: false,
        }),
        Animated.timing(slideAnim, {
          toValue: 1,
          duration: 200,
          easing: Easing.in(Easing.cubic),
          useNativeDriver: true,
        }),
      ]).start(({ finished }) => {
        if (finished) {
          setRendered(false);
        }
      });
    }
  }, [isOpen, rendered, slideAnim, fadeAnim]);

  if (!rendered) {
    return null;
  }

  const backdropColor = fadeAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.65)'],
  });

  const translateY = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 360],
  });

  const handleSelectDifferent = () => {
    onRemoveUnavailable?.();
    if (onSelectDifferentItems) {
      onSelectDifferentItems();
    }
  };

  const handleClose = () => {
    if (hasEligibleItems) {
      onClose?.();
    }
  };

  return (
    <Modal
      visible={rendered}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={handleClose}
    >
      <Animated.View
        style={[styles.container, { backgroundColor: backdropColor }]}
      >
        <Pressable
          style={styles.backdropPress}
          onPress={handleClose}
          disabled={!hasEligibleItems}
        />

        <Animated.View
          style={[
            styles.sheet,
            {
              paddingBottom: Math.max(insets.bottom, 16) + 8,
              transform: [{ translateY }],
            },
          ]}
        >
          <View style={styles.dragHandle} />

          <Pressable
            onPress={handleClose}
            hitSlop={10}
            style={styles.closeButton}
            accessibilityRole="button"
            accessibilityLabel="Close items not available modal"
            disabled={!hasEligibleItems}
          >
            <Text style={styles.closeText}>×</Text>
          </Pressable>

          <View style={styles.illustrationRow}>
            <UnavailableBasketIllustration />
          </View>

          <Text style={styles.title}>Some Item(s) not Available</Text>
          <Text style={styles.description}>
            Some item(s) in your order are currently unavailable. Checkout
            different items or explore other restaurants.
          </Text>

          {hasEligibleItems ? (
            <>
              <Pressable
                onPress={onProceedToPayment}
                style={({ pressed }) => [
                  styles.primaryButton,
                  pressed && styles.buttonPressed,
                ]}
                accessibilityRole="button"
              >
                <Text style={styles.primaryText}>Proceed to Payment</Text>
              </Pressable>
              <Pressable
                onPress={handleSelectDifferent}
                style={({ pressed }) => [
                  styles.secondaryButton,
                  pressed && styles.buttonPressed,
                ]}
                accessibilityRole="button"
              >
                <Text style={styles.secondaryText}>Select Different Items</Text>
              </Pressable>
            </>
          ) : (
            <>
              <Pressable
                onPress={handleSelectDifferent}
                style={({ pressed }) => [
                  styles.primaryButton,
                  pressed && styles.buttonPressed,
                ]}
                accessibilityRole="button"
              >
                <Text style={styles.primaryText}>Select Different Items</Text>
              </Pressable>
              <Pressable
                onPress={onExploreRestaurants}
                style={({ pressed }) => [
                  styles.secondaryButton,
                  pressed && styles.buttonPressed,
                ]}
                accessibilityRole="button"
              >
                <Text style={styles.secondaryText}>Explore Restaurants</Text>
              </Pressable>
            </>
          )}
        </Animated.View>
      </Animated.View>
    </Modal>
  );
};

export default UnavailableItemsNotice;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdropPress: {
    ...StyleSheet.absoluteFillObject,
  },
  sheet: {
    backgroundColor: '#FDF0E7',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 20,
    paddingTop: 10,
    elevation: 16,
  },
  dragHandle: {
    alignSelf: 'center',
    width: 38,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#CFC5BE',
    marginBottom: 8,
  },
  closeButton: {
    alignSelf: 'flex-end',
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#C9BEB6',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.45)',
  },
  closeText: {
    fontSize: 18,
    lineHeight: 20,
    color: '#4A4A4A',
  },
  illustrationRow: {
    alignItems: 'center',
    marginBottom: 14,
  },
  illustrationWrap: {
    width: 112,
    height: 88,
    alignItems: 'center',
    justifyContent: 'flex-end',
    position: 'relative',
  },
  softHalo: {
    position: 'absolute',
    bottom: 2,
    width: 96,
    height: 62,
    borderRadius: 31,
    backgroundColor: 'rgba(235, 200, 178, 0.35)',
  },
  warningBadge: {
    position: 'absolute',
    top: 2,
    alignItems: 'center',
    justifyContent: 'center',
    width: 28,
    height: 24,
    zIndex: 4,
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
  potScene: {
    alignItems: 'center',
    marginBottom: 4,
  },
  ladleStick: {
    width: 4,
    height: 22,
    backgroundColor: '#E5A177',
    borderRadius: 2,
    transform: [{ rotate: '22deg' }],
    marginBottom: -10,
    marginLeft: 18,
    zIndex: 1,
  },
  potRimRow: {
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 2,
  },
  sideHandle: {
    width: 8,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#2E296E',
  },
  potRim: {
    width: 48,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#3C3685',
    marginHorizontal: 1,
  },
  potBody: {
    width: 46,
    height: 28,
    backgroundColor: '#2E296E',
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    marginTop: -1,
    zIndex: 3,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1F1F1F',
    textAlign: 'center',
    marginBottom: 8,
  },
  description: {
    fontSize: 12.5,
    lineHeight: 18,
    color: '#4D4D4D',
    textAlign: 'center',
    paddingHorizontal: 10,
    marginBottom: 22,
  },
  primaryButton: {
    backgroundColor: '#F05236',
    borderRadius: 10,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButton: {
    height: 46,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#F05236',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  primaryText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  secondaryText: {
    color: '#F05236',
    fontSize: 15,
    fontWeight: '600',
  },
  buttonPressed: {
    opacity: 0.88,
  },
});
