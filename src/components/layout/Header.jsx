import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { AppIcon } from '../ui/Badge';

/**
 * Displays the active delivery location title, dropdown arrow, and subtitle.
 */
export function LocationHeader({
  title,
  subtitle,
  showChevron = false,
  onPress,
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Select delivery location"
      style={styles.locationTrigger}
    >
      <View style={styles.pinWrap}>
        <AppIcon name="pin" size={24} color={colors.authCoral} />
      </View>

      <View style={styles.locationTextWrap}>
        <View style={styles.titleRow}>
          <Text style={styles.titleText} numberOfLines={1}>
            {title}
          </Text>
          {showChevron ? (
            <AppIcon name="chevronDown" size={14} color={colors.textCharcoal} />
          ) : null}
        </View>
        <Text style={styles.subtitleText} numberOfLines={1}>
          {subtitle}
        </Text>
      </View>
    </Pressable>
  );
}

/**
 * Top Home screen header with LocationHeader on the left and Cart + Bell icons on the right.
 */
export function HomeHeader({
  locationTitle,
  locationSubtitle,
  showLocationChevron = false,
  onPressLocation,
  onPressSearch,
  onPressNotifications,
}) {
  return (
    <View style={styles.header}>
      <LocationHeader
        title={locationTitle}
        subtitle={locationSubtitle}
        showChevron={showLocationChevron}
        onPress={onPressLocation}
      />

      <View style={styles.headerActions}>
        <Pressable
          onPress={onPressSearch}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Search restaurants"
          style={styles.headerIconButton}
        >
          <AppIcon name="search" size={24} color={colors.textCharcoal} />
        </Pressable>

        <Pressable
          onPress={onPressNotifications}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Notifications"
          style={styles.headerIconButton}
        >
          <AppIcon name="bell" size={21} color={colors.textCharcoal} showDot />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xs,
  },
  locationTrigger: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: spacing.md,
  },
  pinWrap: {
    marginRight: spacing.sm + 2,
  },
  locationTextWrap: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  titleText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textCharcoal,
  },
  subtitleText: {
    fontSize: 12.5,
    color: colors.textSecondary,
    marginTop: 1,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
  },
  headerIconButton: {
    padding: 4,
    position: 'relative',
  },
});

export default HomeHeader;
