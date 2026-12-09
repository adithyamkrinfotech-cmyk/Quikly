import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  formatFullAddress,
  getAddressDisplayLabel,
} from '../hooks/useAddresses';

function LocationPinIcon({ variant = 'coral' }) {
  if (variant === 'light') {
    return (
      <View style={styles.lightPinCircle}>
        <View style={styles.outlinePinBody}>
          <View style={styles.outlinePinInner} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.pinBadge}>
      <View style={styles.pinHead}>
        <View style={styles.pinDot} />
      </View>
      <View style={styles.pinTip} />
    </View>
  );
}

const AddressCard = ({
  address,
  isSelected = false,
  onPress,
  showMenu = false,
  isMenuOpen = false,
  onToggleMenu,
  onEdit,
  onDelete,
  embedded = false,
  pinVariant = 'coral',
}) => {
  const title = getAddressDisplayLabel(address);
  const fullAddress = formatFullAddress(address);

  return (
    <View style={[styles.wrapper, isMenuOpen && styles.wrapperElevated]}>
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          embedded ? styles.embeddedRow : styles.card,
          !embedded && isSelected && styles.cardSelected,
          pressed && styles.cardPressed,
        ]}
        accessibilityRole="button"
        accessibilityLabel={`Address ${title}, ${fullAddress}`}
      >
        <LocationPinIcon variant={pinVariant} />

        <View style={styles.content}>
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
          <Text style={styles.addressText} numberOfLines={2}>
            {fullAddress}
          </Text>
        </View>

        {showMenu ? (
          <Pressable
            onPress={onToggleMenu}
            hitSlop={10}
            style={styles.menuButton}
            accessibilityRole="button"
            accessibilityLabel={`Options for ${title}`}
          >
            <View style={styles.menuDot} />
            <View style={styles.menuDot} />
            <View style={styles.menuDot} />
          </Pressable>
        ) : null}
      </Pressable>

      {showMenu && isMenuOpen ? (
        <View style={styles.dropdown}>
          <Pressable
            onPress={onEdit}
            style={({ pressed }) => [
              styles.dropdownItem,
              pressed && styles.dropdownItemPressed,
            ]}
            accessibilityRole="button"
          >
            <Text style={styles.dropdownText}>Edit</Text>
          </Pressable>
          <View style={styles.dropdownDivider} />
          <Pressable
            onPress={onDelete}
            style={({ pressed }) => [
              styles.dropdownItem,
              pressed && styles.dropdownItemPressed,
            ]}
            accessibilityRole="button"
          >
            <Text style={[styles.dropdownText, styles.deleteText]}>Delete</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
};

export default AddressCard;

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
  },
  wrapperElevated: {
    zIndex: 20,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: '#F3EAE4',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  embeddedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  cardSelected: {
    borderColor: '#F05236',
    borderWidth: 1.5,
  },
  cardPressed: {
    opacity: 0.92,
  },
  lightPinCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#F1F1F3',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  outlinePinBody: {
    width: 15,
    height: 15,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 1,
    borderWidth: 1.5,
    borderColor: '#2B2B2B',
    transform: [{ rotate: '45deg' }],
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -2,
  },
  outlinePinInner: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    borderWidth: 1.3,
    borderColor: '#2B2B2B',
  },
  pinBadge: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F05236',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  pinHead: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#F05236',
  },
  pinTip: {
    width: 0,
    height: 0,
    marginTop: -2,
    borderLeftWidth: 5,
    borderRightWidth: 5,
    borderTopWidth: 7,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: '500',
    color: '#1F1F1F',
    marginBottom: 4,
  },
  addressText: {
    fontSize: 12.5,
    lineHeight: 17.5,
    color: '#757575',
  },
  menuButton: {
    paddingHorizontal: 6,
    paddingVertical: 6,
    marginLeft: 6,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  menuDot: {
    width: 3.5,
    height: 3.5,
    borderRadius: 2,
    backgroundColor: '#444444',
  },
  dropdown: {
    position: 'absolute',
    top: 38,
    right: 12,
    width: 128,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.14,
    shadowRadius: 12,
    elevation: 8,
    zIndex: 30,
  },
  dropdownItem: {
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  dropdownItemPressed: {
    backgroundColor: '#FFF5F2',
  },
  dropdownDivider: {
    height: 1,
    backgroundColor: '#F3F3F3',
  },
  dropdownText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#222222',
  },
  deleteText: {
    color: '#D32F2F',
  },
});
