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

function WarningTriangleIcon() {
  return (
    <View style={styles.triangleWrap}>
      <View style={styles.triangleOuter} />
      <View style={styles.triangleInner} />
      <Text style={styles.triangleExclamation}>!</Text>
    </View>
  );
}

const OfferNotApplicableModal = ({
  visible,
  variant = 'min_order',
  minOrder = 699,
  onPrimaryPress,
  onSecondaryPress,
  onClose,
}) => {
  const insets = useSafeAreaInsets();
  const [rendered, setRendered] = useState(visible);
  const slideAnim = useRef(new Animated.Value(visible ? 0 : 1)).current;
  const fadeAnim = useRef(new Animated.Value(visible ? 1 : 0)).current;

  useEffect(() => {
    if (visible) {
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
  }, [visible, rendered, slideAnim, fadeAnim]);

  if (!rendered) {
    return null;
  }

  const backdropColor = fadeAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.65)'],
  });

  const translateY = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 340],
  });

  const isMinOrder = variant === 'min_order';
  const primaryLabel = isMinOrder ? 'Add More Items' : 'Try Other Offers';
  const secondaryLabel = isMinOrder ? 'Go Back' : 'Go Back To Cart';

  return (
    <Modal
      visible={rendered}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <Animated.View
        style={[styles.container, { backgroundColor: backdropColor }]}
      >
        <Pressable style={styles.backdropPress} onPress={onClose} />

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
            onPress={onClose}
            hitSlop={10}
            style={styles.closeButton}
            accessibilityRole="button"
            accessibilityLabel="Close offer not applicable modal"
          >
            <Text style={styles.closeText}>×</Text>
          </Pressable>

          <View style={styles.iconRow}>
            <WarningTriangleIcon />
          </View>

          <Text
            style={[
              styles.title,
              !isMinOrder && styles.titleNoDescription,
            ]}
          >
            Offer not Applicable
          </Text>

          {isMinOrder ? (
            <Text style={styles.description}>
              Offer applicable above {minOrder}/-
            </Text>
          ) : null}

          <Pressable
            onPress={onPrimaryPress}
            style={({ pressed }) => [
              styles.primaryButton,
              pressed && styles.buttonPressed,
            ]}
            accessibilityRole="button"
          >
            <Text style={styles.primaryText}>{primaryLabel}</Text>
          </Pressable>

          <Pressable
            onPress={onSecondaryPress}
            style={({ pressed }) => [
              styles.secondaryButton,
              pressed && styles.buttonPressed,
            ]}
            accessibilityRole="button"
          >
            <Text style={styles.secondaryText}>{secondaryLabel}</Text>
          </Pressable>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
};

export default OfferNotApplicableModal;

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
  iconRow: {
    alignItems: 'center',
    marginTop: 2,
    marginBottom: 14,
  },
  triangleWrap: {
    width: 44,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  triangleOuter: {
    width: 0,
    height: 0,
    borderLeftWidth: 22,
    borderRightWidth: 22,
    borderBottomWidth: 38,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#D93829',
  },
  triangleInner: {
    position: 'absolute',
    top: 5,
    width: 0,
    height: 0,
    borderLeftWidth: 18,
    borderRightWidth: 18,
    borderBottomWidth: 30,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#FDF0E7',
  },
  triangleExclamation: {
    position: 'absolute',
    top: 13,
    fontSize: 17,
    fontWeight: '700',
    color: '#D93829',
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1F1F1F',
    textAlign: 'center',
    marginBottom: 6,
  },
  titleNoDescription: {
    marginBottom: 24,
  },
  description: {
    fontSize: 13,
    lineHeight: 18,
    color: '#4D4D4D',
    textAlign: 'center',
    marginBottom: 22,
  },
  primaryButton: {
    backgroundColor: '#F05236',
    borderRadius: 10,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  primaryText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F05236',
    borderRadius: 10,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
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
