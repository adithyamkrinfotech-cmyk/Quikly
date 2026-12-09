import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';
import { shadows } from '../../theme/shadows';
import { radii, spacing } from '../../theme/spacing';
import { AppIcon } from './Badge';

const TABS = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'search', label: 'Search', icon: 'search' },
  { id: 'cart', label: 'Cart', icon: 'cart' },
  { id: 'profile', label: 'Profile', icon: 'user' },
];

/**
 * Floating pill-shaped bottom navigation bar matching the Home Screen reference.
 */
export function BottomNavigationBar({
  activeTab = 'home',
  cartCount = 0,
  onSelectTab,
}) {
  const insets = useSafeAreaInsets();
  const bottomOffset = Math.max(insets.bottom, spacing.md);

  return (
    <View
      pointerEvents="box-none"
      style={[styles.wrapper, { bottom: bottomOffset }]}
    >
      <View style={[styles.pill, shadows.panel]}>
        {TABS.map(tab => {
          const isActive = activeTab === tab.id;
          return (
            <Pressable
              key={tab.id}
              onPress={() => onSelectTab?.(tab.id)}
              accessibilityRole="button"
              accessibilityLabel={`${tab.label} tab`}
              style={[styles.tabButton, isActive && styles.tabButtonActive]}
            >
              <View style={styles.iconWrap}>
                <AppIcon
                  name={tab.icon}
                  size={20}
                  color={isActive ? colors.white : colors.textCharcoal}
                />
                {tab.id === 'cart' && cartCount > 0 ? (
                  <View style={styles.cartBadge}>
                    <Text style={styles.cartBadgeText}>
                      {cartCount > 9 ? '9+' : cartCount}
                    </Text>
                  </View>
                ) : null}
              </View>
              {isActive ? (
                <Text style={styles.activeLabel} numberOfLines={1}>
                  {tab.label}
                </Text>
              ) : null}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: spacing.xl,
    right: spacing.xl,
    alignItems: 'center',
  },
  pill: {
    width: '100%',
    height: 62,
    backgroundColor: colors.white,
    borderRadius: radii.pill,
    borderWidth: 1,
    borderColor: '#ECE5DF',
    paddingHorizontal: spacing.sm + 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tabButton: {
    flex: 1,
    height: 46,
    borderRadius: radii.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  tabButtonActive: {
    flex: 1.45,
    backgroundColor: colors.authCoral,
    paddingHorizontal: spacing.md,
  },
  iconWrap: {
    position: 'relative',
  },
  activeLabel: {
    fontSize: 13.5,
    fontWeight: '600',
    color: colors.white,
  },
  cartBadge: {
    position: 'absolute',
    top: -6,
    right: -8,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.authCoral,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  cartBadgeText: {
    fontSize: 9.5,
    fontWeight: '700',
    color: colors.white,
  },
});

export default BottomNavigationBar;
