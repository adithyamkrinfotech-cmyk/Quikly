import React from 'react';
import { StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const CLOCK_MARKERS = [
  { top: 8, left: 32 },
  { top: 15, right: 12, transform: [{ rotate: '45deg' }] },
  { top: 32, right: 6, transform: [{ rotate: '90deg' }] },
  { bottom: 15, right: 12, transform: [{ rotate: '135deg' }] },
  { bottom: 6, left: 32, transform: [{ rotate: '180deg' }] },
  { bottom: 15, left: 12, transform: [{ rotate: '225deg' }] },
  { top: 32, left: 6, transform: [{ rotate: '270deg' }] },
  { top: 15, left: 12, transform: [{ rotate: '315deg' }] },
];

function StopwatchIllustration() {
  return (
    <View style={styles.illustration} accessible accessibilityLabel="Stopwatch showing payment confirmation is in progress">
      <View style={[styles.blueAccent, styles.blueAccentLeft]} />
      <View style={[styles.blueAccent, styles.blueAccentRight]} />
      <View style={styles.stopwatchButton} />
      <View style={styles.clockFace}>
        {CLOCK_MARKERS.map((marker, index) => (
          <View
            key={index}
            style={[styles.clockMarker, marker]}
          />
        ))}
        <View style={styles.minuteHand} />
        <View style={styles.hourHand} />
        <View style={styles.clockPin} />
      </View>
      <View style={styles.notificationBadge}>
        <View style={styles.arrowStem} />
        <View style={styles.arrowHead} />
      </View>
    </View>
  );
}

const AwaitingPaymentConfirmation = () => {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FDEEE5" />

      <View style={styles.header}>
        <View style={styles.backButton} accessibilityElementsHidden>
          <View style={styles.backChevron} />
        </View>
        <Text style={styles.headerTitle}>Payment Options</Text>
      </View>

      <View style={styles.content}>
        <StopwatchIllustration />
        <Text style={styles.title}>Awaiting Payment Confirmation</Text>
        <Text style={styles.description}>
          Please stay on the page while we confirm your payment status.
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default AwaitingPaymentConfirmation;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FDEEE5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 14,
  },
  backButton: {
    width: 30,
    height: 30,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  backChevron: {
    width: 10,
    height: 10,
    borderLeftWidth: 1.8,
    borderBottomWidth: 1.8,
    borderColor: '#1F1F1F',
    transform: [{ rotate: '45deg' }],
    marginLeft: 2,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F1F1F',
    marginLeft: 4,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 88,
    paddingHorizontal: 28,
  },
  illustration: {
    width: 92,
    height: 88,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  blueAccent: {
    position: 'absolute',
    top: 12,
    width: 18,
    height: 12,
    borderRadius: 8,
    backgroundColor: '#A8DDF7',
  },
  blueAccentLeft: {
    left: 7,
    transform: [{ rotate: '-42deg' }],
  },
  blueAccentRight: {
    right: 7,
    transform: [{ rotate: '42deg' }],
  },
  stopwatchButton: {
    position: 'absolute',
    top: 1,
    width: 9,
    height: 8,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
    backgroundColor: '#837780',
  },
  clockFace: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 4,
    borderColor: '#837780',
    backgroundColor: '#FFF9F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  clockMarker: {
    position: 'absolute',
    width: 3,
    height: 5,
    borderRadius: 2,
    backgroundColor: '#D5C9D0',
  },
  minuteHand: {
    position: 'absolute',
    width: 3,
    height: 22,
    top: 12,
    borderRadius: 2,
    backgroundColor: '#D5C9D0',
  },
  hourHand: {
    position: 'absolute',
    width: 3,
    height: 15,
    top: 21,
    transform: [{ rotate: '45deg' }],
    borderRadius: 2,
    backgroundColor: '#D5C9D0',
  },
  clockPin: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#837780',
  },
  notificationBadge: {
    position: 'absolute',
    right: -1,
    bottom: -1,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FF7E8C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrowStem: {
    width: 4,
    height: 14,
    borderRadius: 2,
    backgroundColor: '#FFFFFF',
    marginTop: -4,
  },
  arrowHead: {
    position: 'absolute',
    bottom: 8,
    width: 0,
    height: 0,
    borderLeftWidth: 7,
    borderRightWidth: 7,
    borderTopWidth: 8,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: '#FFFFFF',
  },
  title: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '700',
    color: '#171717',
    textAlign: 'center',
  },
  description: {
    maxWidth: 280,
    marginTop: 6,
    fontSize: 12,
    lineHeight: 17,
    fontWeight: '400',
    color: '#88827F',
    textAlign: 'center',
  },
});
