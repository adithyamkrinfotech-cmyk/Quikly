import React, { useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AddressCard from '../../src/features/location/components/AddressCard';
import { useAddresses } from '../../src/features/location/hooks/useAddresses';
import ProfileHeader from '../../src/features/profile/components/ProfileHeader';

const SavedAddressesScreen = ({ navigation }) => {
  const { addresses, deleteAddress } = useAddresses();
  const [openMenuId, setOpenMenuId] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);

  const openAddressForm = address => {
    setOpenMenuId(null);
    navigation?.navigate?.('AddressForm', address ? { address } : undefined);
  };

  const confirmDelete = () => {
    if (!pendingDelete) {
      return;
    }
    deleteAddress(pendingDelete.id);
    setPendingDelete(null);
    setOpenMenuId(null);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FDEEE5" />
      <ProfileHeader
        title="Saved Address"
        onBack={() => navigation?.goBack?.()}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {addresses.length > 0 ? (
          addresses.map(address => (
            <View key={address.id} style={styles.addressWrap}>
              <AddressCard
                address={address}
                pinVariant="light"
                showMenu
                isMenuOpen={openMenuId === address.id}
                onToggleMenu={() =>
                  setOpenMenuId(current =>
                    current === address.id ? null : address.id,
                  )
                }
                onEdit={() => openAddressForm(address)}
                onDelete={() => {
                  setOpenMenuId(null);
                  setPendingDelete(address);
                }}
              />
            </View>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No Saved Addresses</Text>
            <Text style={styles.emptyDescription}>
              Add an address to make checkout easier.
            </Text>
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          onPress={() => openAddressForm(null)}
          style={({ pressed }) => [
            styles.addButton,
            pressed && styles.buttonPressed,
          ]}
          accessibilityRole="button"
        >
          <Text style={styles.addButtonText}>Add New Address</Text>
        </Pressable>
      </View>

      <Modal
        visible={pendingDelete !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setPendingDelete(null)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.confirmCard}>
            <Text style={styles.confirmTitle}>Delete Address?</Text>
            <Text style={styles.confirmDescription}>
              This saved address will be removed.
            </Text>
            <View style={styles.confirmActions}>
              <Pressable
                onPress={() => setPendingDelete(null)}
                style={styles.cancelButton}
                accessibilityRole="button"
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>
              <Pressable
                onPress={confirmDelete}
                style={styles.deleteButton}
                accessibilityRole="button"
              >
                <Text style={styles.deleteText}>Delete</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default SavedAddressesScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FDEEE5',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 10,
    paddingTop: 6,
    paddingBottom: 16,
  },
  addressWrap: {
    marginBottom: 9,
    zIndex: 1,
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 110,
    paddingHorizontal: 24,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#202020',
  },
  emptyDescription: {
    marginTop: 7,
    fontSize: 12,
    color: '#777777',
    textAlign: 'center',
  },
  footer: {
    paddingHorizontal: 10,
    paddingTop: 9,
    paddingBottom: 10,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  addButton: {
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: '#FF5846',
  },
  buttonPressed: {
    opacity: 0.9,
  },
  addButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  modalBackdrop: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
    backgroundColor: 'rgba(0,0,0,0.38)',
  },
  confirmCard: {
    width: '100%',
    borderRadius: 12,
    padding: 18,
    backgroundColor: '#FFFFFF',
  },
  confirmTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#202020',
  },
  confirmDescription: {
    marginTop: 8,
    fontSize: 13,
    lineHeight: 18,
    color: '#666666',
  },
  confirmActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 18,
  },
  cancelButton: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    marginRight: 8,
  },
  cancelText: {
    fontSize: 13,
    color: '#555555',
  },
  deleteButton: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 6,
    backgroundColor: '#FF5846',
  },
  deleteText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});