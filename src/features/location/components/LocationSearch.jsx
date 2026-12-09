import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { AppIcon } from '../../../components/ui/Badge';
import { BottomSheet } from '../../../components/ui/BottomSheet';
import { Input } from '../../../components/ui/Input';
import { useLocationStore } from '../../../store/locationStore';
import { colors } from '../../../theme/colors';
import { radii, spacing } from '../../../theme/spacing';
import { useCurrentLocation } from '../hooks/useCurrentLocation';

/**
 * Screen 2 Bottom Sheet: "Select Delivery Location" with Pincode check,
 * Use my current location (native permission + GPS), and Search Location navigation.
 */
export function SelectDeliveryLocationSheet({
  visible,
  onClose,
  onNavigateToSearch,
}) {
  const { checkAndApplyPincode } = useLocationStore();
  const {
    isLocating,
    locationError,
    clearLocationError,
    requestAndUpdateLocation,
  } = useCurrentLocation();

  const [pincode, setPincode] = useState('');
  const [pincodeError, setPincodeError] = useState('');
  const [isCheckingPincode, setIsCheckingPincode] = useState(false);

  const handlePincodeChange = useCallback(
    text => {
      const digitsOnly = text.replace(/[^0-9]/g, '').slice(0, 6);
      setPincode(digitsOnly);
      if (pincodeError) {
        setPincodeError('');
      }
      if (locationError) {
        clearLocationError();
      }
    },
    [pincodeError, locationError, clearLocationError],
  );

  const handleCheckPincode = useCallback(async () => {
    setPincodeError('');
    setIsCheckingPincode(true);
    try {
      const result = await checkAndApplyPincode(pincode);
      if (result?.serviceable) {
        setPincode('');
        onClose();
      } else {
        setPincodeError('Delivery is currently unavailable for this pincode.');
      }
    } catch (err) {
      setPincodeError(err?.message || 'Enter a valid 6-digit pincode.');
    } finally {
      setIsCheckingPincode(false);
    }
  }, [checkAndApplyPincode, pincode, onClose]);

  const handleUseCurrentLocation = useCallback(async () => {
    setPincodeError('');
    const result = await requestAndUpdateLocation();
    if (result?.ok) {
      onClose();
    }
  }, [requestAndUpdateLocation, onClose]);

  const handleSearchLocation = useCallback(() => {
    onClose();
    onNavigateToSearch?.();
  }, [onClose, onNavigateToSearch]);

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title="Select Delivery Location"
    >
      <Input
        value={pincode}
        onChangeText={handlePincodeChange}
        placeholder="Enter Pincode"
        keyboardType="number-pad"
        maxLength={6}
        error={pincodeError}
        accessibilityLabel="Enter Pincode"
        rightAccessory={
          <Pressable
            onPress={handleCheckPincode}
            disabled={isCheckingPincode}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Check Pincode"
          >
            {isCheckingPincode ? (
              <ActivityIndicator size="small" color={colors.primary} />
            ) : (
              <Text style={styles.checkPincodeText}>Check Pincode</Text>
            )}
          </Pressable>
        }
      />

      {locationError ? (
        <Text style={styles.locationErrorText}>{locationError}</Text>
      ) : null}

      <View style={styles.actionsList}>
        <Pressable
          onPress={handleUseCurrentLocation}
          disabled={isLocating}
          accessibilityRole="button"
          accessibilityLabel="Use my current location"
          style={({ pressed }) => [
            styles.actionRow,
            pressed && styles.actionRowPressed,
          ]}
        >
          <View style={styles.actionLeft}>
            <AppIcon name="crosshair" size={18} color={colors.textCharcoal} />
            <Text style={styles.actionText}>Use my current location</Text>
          </View>
          {isLocating ? (
            <ActivityIndicator size="small" color={colors.primary} />
          ) : (
            <AppIcon name="chevronRight" size={16} color={colors.textCharcoal} />
          )}
        </Pressable>

        <Pressable
          onPress={handleSearchLocation}
          accessibilityRole="button"
          accessibilityLabel="Search Location"
          style={({ pressed }) => [
            styles.actionRow,
            pressed && styles.actionRowPressed,
          ]}
        >
          <View style={styles.actionLeft}>
            <AppIcon name="map" size={18} color={colors.textCharcoal} />
            <Text style={styles.actionText}>Search Location</Text>
          </View>
          <AppIcon name="chevronRight" size={16} color={colors.textCharcoal} />
        </Pressable>
      </View>
    </BottomSheet>
  );
}

/**
 * Location search input + result item list used in Location Search screen.
 */
export function LocationSearch({
  query,
  onChangeQuery,
  results,
  isSearching,
  onSelectLocation,
}) {
  return (
    <View style={styles.searchRoot}>
      <Input
        value={query}
        onChangeText={onChangeQuery}
        placeholder="Search area, street, or pincode"
        leftAccessory={<AppIcon name="search" size={18} color={colors.textMuted} />}
        accessibilityLabel="Search location input"
      />

      {isSearching ? (
        <View style={styles.loadingWrap}>
          <ActivityIndicator size="small" color={colors.primary} />
        </View>
      ) : (
        <View style={styles.resultsList}>
          {results.length === 0 ? (
            <Text style={styles.emptyText}>
              No matching delivery locations found.
            </Text>
          ) : (
            results.map(item => (
              <Pressable
                key={item.id}
                onPress={() => onSelectLocation?.(item)}
                accessibilityRole="button"
                accessibilityLabel={`${item.area}, ${item.city}`}
                style={({ pressed }) => [
                  styles.resultItem,
                  pressed && styles.actionRowPressed,
                ]}
              >
                <View style={styles.resultIcon}>
                  <AppIcon name="pin" size={17} color={colors.primary} />
                </View>
                <View style={styles.resultContent}>
                  <Text style={styles.resultArea}>{item.area}</Text>
                  <Text style={styles.resultMeta} numberOfLines={1}>
                    {item.city}
                    {item.pincode ? ` • ${item.pincode}` : ''}
                  </Text>
                </View>
                <AppIcon name="chevronRight" size={15} color={colors.textMuted} />
              </Pressable>
            ))
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  checkPincodeText: {
    fontSize: 13.5,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  locationErrorText: {
    fontSize: 12.5,
    lineHeight: 18,
    color: colors.error,
    marginTop: spacing.sm,
  },
  actionsList: {
    marginTop: spacing.md,
    gap: spacing.xs,
  },
  actionRow: {
    minHeight: 46,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderRadius: radii.sm,
  },
  actionRowPressed: {
    opacity: 0.7,
  },
  actionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  actionText: {
    fontSize: 15.5,
    fontWeight: '500',
    color: colors.textCharcoal,
  },
  searchRoot: {
    flex: 1,
  },
  loadingWrap: {
    paddingVertical: spacing.xl,
    alignItems: 'center',
  },
  resultsList: {
    marginTop: spacing.md,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  resultIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.peachBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  resultContent: {
    flex: 1,
    paddingRight: spacing.sm,
  },
  resultArea: {
    fontSize: 14.5,
    fontWeight: '600',
    color: colors.textCharcoal,
  },
  resultMeta: {
    fontSize: 12.5,
    color: colors.textMuted,
    marginTop: 2,
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 14,
    color: colors.textMuted,
    marginTop: spacing.xl,
  },
});

export default LocationSearch;
