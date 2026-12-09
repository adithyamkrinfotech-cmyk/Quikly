
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AppIcon } from '../../../components/ui/Badge';
import { colors } from '../../../theme/colors';
import { radii, spacing } from '../../../theme/spacing';

export function AddressCard({
  address,
  onPress,
  isSelected = false,
  embedded = false,
  pinVariant,
  showMenu = false,
  isMenuOpen = false,
  onToggleMenu,
  onEdit,
  onDelete,
}) {
  const fullAddress = [
    address?.houseNumber,
    address?.streetAddress,
    address?.locality,
    address?.city,
    address?.pincode,
  ]
    .filter(Boolean)
    .join(', ');

  return (
    <View
      style={[
        styles.wrapper,
        embedded && styles.embedded,
      ]}
    >
      <Pressable
        onPress={() => onPress?.(address)}
        style={({ pressed }) => [
          styles.card,
          isSelected && styles.selectedCard,
          pressed && styles.pressed,
        ]}
        accessibilityRole="button"
        accessibilityLabel={`Select ${address?.label || 'saved'} address`}
      >
        <View
          style={[
            styles.iconWrap,
            pinVariant === 'light' && styles.lightIconWrap,
          ]}
        >
          <AppIcon name="pin" size={18} color={colors.primary} />
        </View>

        <View style={styles.content}>
          <Text style={styles.label}>
            {address?.label || address?.addressType || 'Saved Address'}
          </Text>

          <Text style={styles.details} numberOfLines={2}>
            {fullAddress}
          </Text>
        </View>

        {isSelected ? (
          <AppIcon name="check" size={18} color={colors.primary} />
        ) : null}

        {showMenu ? (
          <Pressable
            onPress={onToggleMenu}
            hitSlop={10}
            style={styles.menuButton}
            accessibilityRole="button"
            accessibilityLabel="Address options"
          >
            <Text style={styles.menuDots}>•••</Text>
          </Pressable>
        ) : !showMenu && !isSelected ? (
          <AppIcon
            name="chevronRight"
            size={16}
            color={colors.textMuted}
          />
        ) : null}
      </Pressable>

      {showMenu && isMenuOpen ? (
        <View style={styles.menu}>
          <Pressable
            onPress={onEdit}
            style={styles.menuItem}
            accessibilityRole="button"
          >
            <Text style={styles.menuText}>Edit</Text>
          </Pressable>

          <View style={styles.menuDivider} />

          <Pressable
            onPress={onDelete}
            style={styles.menuItem}
            accessibilityRole="button"
          >
            <Text style={styles.deleteText}>Delete</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
    marginBottom: spacing.sm,
  },
  embedded: {
    marginBottom: 0,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    padding: spacing.md,
  },
  selectedCard: {
    borderColor: colors.primary,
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
  lightIconWrap: {
    backgroundColor: colors.peachBg,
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
  menuButton: {
    minWidth: 30,
    minHeight: 32,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xs,
  },
  menuDots: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.textMuted,
    letterSpacing: 1,
  },
  menu: {
    position: 'absolute',
    top: 48,
    right: 12,
    zIndex: 20,
    elevation: 5,
    minWidth: 120,
    backgroundColor: colors.white,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    paddingVertical: spacing.xs,
  },
  menuItem: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  menuText: {
    fontSize: 13,
    color: colors.textCharcoal,
  },
  deleteText: {
    fontSize: 13,
    color: colors.error,
  },
  menuDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.inputBorder,
  },
});

export default AddressCard;
