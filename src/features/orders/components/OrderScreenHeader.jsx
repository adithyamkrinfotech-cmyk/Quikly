import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

function HelpHeadsetIcon() {
  return (
    <View style={styles.headsetWrap}>
      <View style={styles.headsetArc} />
      <View style={styles.headsetEarLeft} />
      <View style={styles.headsetEarRight} />
    </View>
  );
}

export function navigateToOrderRoute(navigation, candidates, params) {
  if (typeof navigation?.navigate !== 'function') {
    return false;
  }
  const routeNames = navigation.getState?.()?.routeNames || [];
  const matched = candidates.find(name => routeNames.includes(name));
  navigation.navigate(matched || candidates[0], params);
  return true;
}

export const OrderScreenHeader = ({ title, onBack, onHelp }) => (
  <View style={styles.header}>
    <View style={styles.headerLeft}>
      <Pressable
        onPress={onBack}
        hitSlop={10}
        style={styles.backButton}
        accessibilityRole="button"
        accessibilityLabel="Go back"
      >
        <View style={styles.backChevron} />
      </Pressable>
      <Text style={styles.headerTitle}>{title}</Text>
    </View>

    {onHelp ? (
      <Pressable
        onPress={onHelp}
        hitSlop={8}
        style={styles.helpButton}
        accessibilityRole="button"
        accessibilityLabel="Help"
      >
        <HelpHeadsetIcon />
        <Text style={styles.helpLabel}>Help</Text>
      </Pressable>
    ) : null}
  </View>
);

export const OrderActionBanner = ({ message, isError = false, onDismiss }) => {
  if (!message) {
    return null;
  }
  return (
    <View
      style={[
        styles.banner,
        isError ? styles.bannerError : styles.bannerNotice,
      ]}
    >
      <Text
        style={[
          styles.bannerText,
          isError ? styles.bannerErrorText : styles.bannerNoticeText,
        ]}
      >
        {message}
      </Text>
      {onDismiss ? (
        <Pressable onPress={onDismiss} hitSlop={8} accessibilityRole="button">
          <Text style={styles.dismissText}>Dismiss</Text>
        </Pressable>
      ) : null}
    </View>
  );
};

export default OrderScreenHeader;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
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
    borderColor: '#1F242B',
    transform: [{ rotate: '45deg' }],
    marginLeft: 2,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#1F242B',
    marginLeft: 4,
  },
  helpButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  headsetWrap: {
    width: 15,
    height: 14,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  headsetArc: {
    width: 13,
    height: 11,
    borderTopLeftRadius: 7,
    borderTopRightRadius: 7,
    borderWidth: 1.6,
    borderBottomWidth: 0,
    borderColor: '#1F242B',
  },
  headsetEarLeft: {
    position: 'absolute',
    left: 0,
    bottom: 1,
    width: 3,
    height: 5,
    borderRadius: 1.5,
    backgroundColor: '#1F242B',
  },
  headsetEarRight: {
    position: 'absolute',
    right: 0,
    bottom: 1,
    width: 3,
    height: 5,
    borderRadius: 1.5,
    backgroundColor: '#1F242B',
  },
  helpLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: '#1F242B',
  },
  banner: {
    marginHorizontal: 14,
    marginBottom: 8,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  bannerError: {
    backgroundColor: '#FFF1F0',
    borderColor: '#FAD1CE',
  },
  bannerNotice: {
    backgroundColor: '#FFF7E6',
    borderColor: '#F6DCA8',
  },
  bannerText: {
    flex: 1,
    fontSize: 11,
    lineHeight: 15,
  },
  bannerErrorText: {
    color: '#B42318',
  },
  bannerNoticeText: {
    color: '#8D5B00',
  },
  dismissText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FF5846',
  },
});
