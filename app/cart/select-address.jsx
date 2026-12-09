import React, { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AddressCard from '../../src/features/location/components/AddressCard';
import {
  getAddressDisplayLabel,
  useAddresses,
} from '../../src/features/location/hooks/useAddresses';

function navigateTo(navigation, candidates, params) {
  if (!navigation?.navigate) {
    return;
  }
  const routeNames = navigation.getState?.()?.routeNames || [];
  const matched = candidates.find(name => routeNames.includes(name));
  navigation.navigate(matched || candidates[0], params);
}

const SelectAddressScreen = ({
  navigation,
  onNavigateAddAddress,
  onNavigateEditAddress,
}) => {
  const {
    addresses,
    selectedAddressId,
    selectAddress,
    deleteAddress,
  } = useAddresses();

  const [openMenuId, setOpenMenuId] = useState(null);

  const handleSelectAddress = id => {
    if (openMenuId) {
      setOpenMenuId(null);
      return;
    }
    selectAddress(id);
    navigation?.goBack?.();
  };

  const handleEdit = address => {
    setOpenMenuId(null);
    if (onNavigateEditAddress) {
      onNavigateEditAddress(address);
      return;
    }
    navigateTo(
      navigation,
      ['AddressForm', '(location)/address-form', 'address-form'],
      { address },
    );
  };

  const handleDelete = address => {
    setOpenMenuId(null);
    const label = getAddressDisplayLabel(address);
    Alert.alert(
      'Delete Address',
      `Remove "${label}" from your saved addresses?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteAddress(address.id),
        },
      ],
    );
  };

  const handleAddNew = () => {
    setOpenMenuId(null);
    if (onNavigateAddAddress) {
      onNavigateAddAddress();
      return;
    }
    navigateTo(navigation, [
      'AddressForm',
      '(location)/address-form',
      'address-form',
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FDEEE5" />

      <View style={styles.header}>
        <Pressable
          onPress={() => navigation?.goBack?.()}
          hitSlop={10}
          style={styles.backButton}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <View style={styles.backChevron} />
        </Pressable>
        <Text style={styles.headerTitle}>Select Address</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        onScrollBeginDrag={() => setOpenMenuId(null)}
      >
        {addresses.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>No saved addresses</Text>
            <Text style={styles.emptySubtitle}>
              Add a delivery address to get your food delivered fast.
            </Text>
          </View>
        ) : (
          <View style={styles.list}>
            {addresses.map(address => (
              <AddressCard
                key={address.id}
                address={address}
                isSelected={address.id === selectedAddressId}
                onPress={() => handleSelectAddress(address.id)}
                showMenu
                isMenuOpen={openMenuId === address.id}
                onToggleMenu={() =>
                  setOpenMenuId(prev =>
                    prev === address.id ? null : address.id,
                  )
                }
                onEdit={() => handleEdit(address)}
                onDelete={() => handleDelete(address)}
              />
            ))}
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          onPress={handleAddNew}
          style={({ pressed }) => [
            styles.addButton,
            pressed && styles.addButtonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Add New Address"
        >
          <Text style={styles.addButtonText}>Add New Address</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default SelectAddressScreen;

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
    backgroundColor: '#FDEEE5',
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 28,
  },
  list: {
    gap: 12,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F3EAE4',
    marginTop: 12,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F1F1F',
    marginBottom: 6,
  },
  emptySubtitle: {
    fontSize: 13.5,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 19,
  },
  footer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 14,
    borderTopWidth: 1,
    borderTopColor: '#F2E7DF',
  },
  addButton: {
    backgroundColor: '#F05236',
    borderRadius: 10,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonPressed: {
    opacity: 0.9,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 15.5,
    fontWeight: '700',
  },
});
