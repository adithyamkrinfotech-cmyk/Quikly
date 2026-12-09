import { useNavigation } from '@react-navigation/native';
import React, { useCallback } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen } from '../../src/components/layout/Screen';
import { AppIcon } from '../../src/components/ui/Badge';
import { Button } from '../../src/components/ui/Button';
import { ROUTES } from '../../src/constants/routes';
import { AddressCard } from '../../src/features/location/components/AddressCard';
import { LocationSearch } from '../../src/features/location/components/LocationSearch';
import { useLocationSearchList } from '../../src/features/location/hooks/useAddresses';
import { useCurrentLocation } from '../../src/features/location/hooks/useCurrentLocation';
import { locationApi } from '../../src/features/location/api';
import { useLocationStore } from '../../src/store/locationStore';
import { colors } from '../../src/theme/colors';
import { shadows } from '../../src/theme/shadows';
import { radii, spacing } from '../../src/theme/spacing';

export default function SelectLocationScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { savedAddresses, setDeliveryLocation } = useLocationStore();
  const { query, setQuery, results, isSearching } = useLocationSearchList();
  const { isLocating, locationError, requestAndUpdateLocation } =
    useCurrentLocation();

  const handleSelectSearchItem = useCallback(
    item => {
      setDeliveryLocation({
        city: item.city,
        area: item.area,
        pincode: item.pincode,
        addressLine: item.addressLine,
        source: 'search',
      });
      navigation.goBack();
    },
    [setDeliveryLocation, navigation],
  );

  const handleSelectSavedAddress = useCallback(
    address => {
      setDeliveryLocation(locationApi.addressToLocation(address));
      navigation.goBack();
    },
    [setDeliveryLocation, navigation],
  );

  const handleDetectCurrent = useCallback(async () => {
    const res = await requestAndUpdateLocation();
    if (res?.ok) {
      navigation.goBack();
    }
  }, [requestAndUpdateLocation, navigation]);

  return (
    <Screen
      backgroundColor={colors.peachBg}
      statusBarColor={colors.peachBg}
      barStyle="dark-content"
      edges={['top']}
    >
      <View style={styles.root}>
        {/* Top Navigation Header */}
        <View style={styles.header}>
          <Pressable
            onPress={() => navigation.goBack()}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            style={styles.backBtn}
          >
            <AppIcon name="chevronLeft" size={20} color={colors.textCharcoal} />
          </Pressable>
          <Text style={styles.headerTitle}>Search Delivery Location</Text>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          {/* Current GPS Location Action */}
          <Pressable
            onPress={handleDetectCurrent}
            disabled={isLocating}
            accessibilityRole="button"
            accessibilityLabel="Use current location"
            style={({ pressed }) => [
              styles.gpsCard,
              pressed && styles.gpsPressed,
            ]}
          >
            <View style={styles.gpsLeft}>
              <AppIcon name="crosshair" size={18} color={colors.primary} />
              <View>
                <Text style={styles.gpsTitle}>Use my current location</Text>
                <Text style={styles.gpsSubtitle}>
                  Enable GPS to detect your delivery area
                </Text>
              </View>
            </View>
            {isLocating ? (
              <ActivityIndicator size="small" color={colors.primary} />
            ) : (
              <AppIcon name="chevronRight" size={16} color={colors.primary} />
            )}
          </Pressable>

          {locationError ? (
            <Text style={styles.errorText}>{locationError}</Text>
          ) : null}

          {/* Saved Addresses if any */}
          {savedAddresses.length > 0 ? (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Saved Addresses</Text>
              {savedAddresses.map(addr => (
                <AddressCard
                  key={addr.id}
                  address={addr}
                  onPress={handleSelectSavedAddress}
                />
              ))}
            </View>
          ) : null}

          {/* Location Search */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Nearby & Popular Locations</Text>
            <LocationSearch
              query={query}
              onChangeQuery={setQuery}
              results={results}
              isSearching={isSearching}
              onSelectLocation={handleSelectSearchItem}
            />
          </View>
        </ScrollView>

        {/* Bottom Add New Address Action */}
        <View
          style={[
            styles.footer,
            shadows.panel,
            { paddingBottom: Math.max(insets.bottom, spacing.lg) },
          ]}
        >
          <Button
            title="Add New Address"
            onPress={() => navigation.navigate(ROUTES.ADDRESS_FORM)}
            accessibilityLabel="Add New Address"
          />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.peachBg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  backBtn: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.xs,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textCharcoal,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  gpsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    padding: spacing.md + 2,
    marginBottom: spacing.md,
  },
  gpsPressed: {
    opacity: 0.88,
  },
  gpsLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
  },
  gpsTitle: {
    fontSize: 14.5,
    fontWeight: '600',
    color: colors.primary,
  },
  gpsSubtitle: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  errorText: {
    fontSize: 12.5,
    color: colors.error,
    marginBottom: spacing.md,
  },
  section: {
    marginTop: spacing.sm,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  footer: {
    backgroundColor: colors.white,
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md + 2,
  },
});
