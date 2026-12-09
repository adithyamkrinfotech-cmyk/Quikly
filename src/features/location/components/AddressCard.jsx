import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AppIcon } from '../../../components/ui/Badge';
import { colors } from '../../../theme/colors';
import { radii, spacing } from '../../../theme/spacing';

export function AddressCard({ address, onPress }) {
  const fullAddress = [
    address.houseNumber,
    address.streetAddress,
    address.locality,
    address.city,
  ]
    .filter(Boolean)
    .join(', ');

  return (
    <Pressable
      onPress={() => onPress?.(address)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel={`Select ${address.label} address`}
    >
      <View style={styles.iconWrap}>
        <AppIcon name="pin" size={18} color={colors.primary} />
      </View>
      <View style={styles.content}>
        <Text style={styles.label}>{address.label}</Text>
        <Text style={styles.details} numberOfLines={2}>
          {fullAddress}
        </Text>
      </View>
      <AppIcon name="chevronRight" size={16} color={colors.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  pressed: {
    opacity: 0.88,
  },
  iconWrap: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.peachBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  content: {
    flex: 1,
    paddingRight: spacing.sm,
  },
  label: {
    fontSize: 14.5,
    fontWeight: '600',
    color: colors.textCharcoal,
  },
  details: {
    fontSize: 12.5,
    lineHeight: 18,
    color: colors.textMuted,
    marginTop: 2,
  },
});

export default AddressCard;
