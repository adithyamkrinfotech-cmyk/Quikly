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

function PaymentFailureIcon() {
  return (
    <View style={styles.iconContainer}>
      <View style={styles.noteBox}>
        <View style={styles.noteCircle} />
        <View style={styles.noteLine} />
      </View>
      <View style={styles.errorBadge}>
        <View style={styles.errorSlash} />
      </View>
    </View>
  );
}

const PaymentFailureModal = ({ visible, onTryAgain, onClose }) => {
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
    outputRange: [0, 320],
  });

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
            accessibilityLabel="Close payment failure modal"
          >
            <Text style={styles.closeText}>×</Text>
          </Pressable>

          <View style={styles.iconRow}>
            <PaymentFailureIcon />
          </View>

          <Text style={styles.title}>Payment Failure</Text>
          <Text style={styles.message}>
            Your payment could not be completed. Please try again to complete
            the order.
          </Text>

          <Pressable
            onPress={onTryAgain}
            style={({ pressed }) => [
              styles.tryAgainButton,
              pressed && styles.buttonPressed,
            ]}
            accessibilityRole="button"
          >
            <Text style={styles.tryAgainText}>Try Again</Text>
          </Pressable>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
};

export default PaymentFailureModal;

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
    fontWeight: '400',
  },
  iconRow: {
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 12,
  },
  iconContainer: {
    width: 48,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  noteBox: {
    width: 38,
    height: 26,
    borderWidth: 1.8,
    borderColor: '#F05236',
    borderRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#FFF8F4',
  },
  noteCircle: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 1.6,
    borderColor: '#F05236',
  },
  noteLine: {
    width: 2,
    height: 12,
    borderRadius: 1,
    backgroundColor: '#F05236',
  },
  errorBadge: {
    position: 'absolute',
    left: 0,
    bottom: 0,
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1.8,
    borderColor: '#F05236',
    backgroundColor: '#FDF0E7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorSlash: {
    width: 10,
    height: 1.8,
    backgroundColor: '#F05236',
    transform: [{ rotate: '-45deg' }],
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F1F1F',
    textAlign: 'center',
    marginBottom: 8,
  },
  message: {
    fontSize: 13.5,
    lineHeight: 19,
    color: '#4D4D4D',
    textAlign: 'center',
    paddingHorizontal: 10,
    marginBottom: 24,
  },
  tryAgainButton: {
    backgroundColor: '#F05236',
    borderRadius: 10,
    height: 46,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tryAgainText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  buttonPressed: {
    opacity: 0.88,
  },
});
