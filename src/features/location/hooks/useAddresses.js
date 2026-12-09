import { useEffect, useState } from 'react';

const INITIAL_ADDRESSES = [
  {
    id: 'addr-1',
    type: 'Home',
    customLabel: '',
    recipientName: 'Aarav Sharma',
    phone: '9876543210',
    houseNumber: 'Tower 6A, 2nd Floor',
    streetArea: '14, CR Layout, JP Nagar',
    locality: 'JP Nagar',
    landmark: 'Near Central Park',
    city: 'Bangalore',
    state: 'Karnataka',
    pincode: '560081',
  },
  {
    id: 'addr-2',
    type: 'Office',
    customLabel: '',
    recipientName: 'Aarav Sharma',
    phone: '9876543210',
    houseNumber: 'Tower 4D, 8th Floor',
    streetArea: '14, CR Layout, JP Nagar',
    locality: 'JP Nagar',
    landmark: 'Opposite Tech Park Gate',
    city: 'Bangalore',
    state: 'Karnataka',
    pincode: '560081',
  },
  {
    id: 'addr-3',
    type: 'Other',
    customLabel: 'Parents Home',
    recipientName: 'Rajesh Sharma',
    phone: '9876501234',
    houseNumber: 'Tower 4D, 1st Floor',
    streetArea: '14, CR Layout, JP Nagar',
    locality: 'JP Nagar',
    landmark: 'Next to Green Mart',
    city: 'Bangalore',
    state: 'Karnataka',
    pincode: '560081',
  },
];

// Isolated temporary state for the Cart & Address flow until global store is wired.
let addressState = {
  addresses: INITIAL_ADDRESSES,
  selectedAddressId: 'addr-1',
};

const listeners = new Set();

function notifyListeners() {
  listeners.forEach(listener => listener({ ...addressState }));
}

export function getAddressDisplayLabel(address) {
  if (!address) {
    return '';
  }
  if (address.type === 'Other' && address.customLabel?.trim()) {
    return address.customLabel.trim();
  }
  return address.type || 'Home';
}

export function formatFullAddress(address) {
  if (!address) {
    return '';
  }
  const primaryParts = [
    address.houseNumber,
    address.streetArea,
    address.locality &&
    !address.streetArea
      ?.toLowerCase()
      .includes(address.locality.toLowerCase())
      ? address.locality
      : null,
    address.city,
  ]
    .map(part => (part ? part.trim() : ''))
    .filter(Boolean);

  const line = primaryParts.join(', ');
  return address.pincode?.trim() ? `${line} - ${address.pincode.trim()}` : line;
}

export function useAddresses() {
  const [state, setState] = useState(addressState);

  useEffect(() => {
    const handler = nextState => setState(nextState);
    listeners.add(handler);
    return () => {
      listeners.delete(handler);
    };
  }, []);

  const selectedAddress =
    state.addresses.find(item => item.id === state.selectedAddressId) || null;

  const selectAddress = id => {
    addressState = {
      ...addressState,
      selectedAddressId: id,
    };
    notifyListeners();
  };

  const clearSelectedAddress = () => {
    addressState = {
      ...addressState,
      selectedAddressId: null,
    };
    notifyListeners();
  };

  const addAddress = payload => {
    const newAddress = {
      ...payload,
      id: `addr-${Date.now()}`,
    };
    addressState = {
      addresses: [newAddress, ...addressState.addresses],
      selectedAddressId: newAddress.id,
    };
    notifyListeners();
    return newAddress;
  };

  const updateAddress = (id, payload) => {
    addressState = {
      ...addressState,
      addresses: addressState.addresses.map(item =>
        item.id === id ? { ...item, ...payload, id } : item,
      ),
    };
    notifyListeners();
  };

  const deleteAddress = id => {
    const remaining = addressState.addresses.filter(item => item.id !== id);
    const nextSelected =
      addressState.selectedAddressId === id
        ? remaining[0]?.id || null
        : addressState.selectedAddressId;

    addressState = {
      addresses: remaining,
      selectedAddressId: nextSelected,
    };
    notifyListeners();
  };

  return {
    addresses: state.addresses,
    selectedAddressId: state.selectedAddressId,
    selectedAddress,
    selectAddress,
    clearSelectedAddress,
    addAddress,
    updateAddress,
    deleteAddress,
  };
}
