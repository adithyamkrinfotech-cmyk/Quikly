import React, { useMemo, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AddressTypeChips from '../../src/features/location/components/AddressTypeChips';
import { useAddresses } from '../../src/features/location/hooks/useAddresses';

function validateFields(values) {
  const errors = {};

  if (!values.houseNumber.trim()) {
    errors.houseNumber = 'House Number / Tower / Block is required';
  }
  if (!values.streetArea.trim()) {
    errors.streetArea = 'Address (Building, Street, Area) is required';
  }
  if (!values.locality.trim()) {
    errors.locality = 'Locality / Town is required';
  }

  return errors;
}

const FormField = ({
  label,
  required = false,
  value,
  onChangeText,
  onBlur,
  placeholder,
  error,
}) => (
  <View style={styles.fieldGroup}>
    <Text style={styles.fieldLabel}>
      {label}
      {required ? <Text style={styles.requiredMark}> *</Text> : null}
    </Text>
    <TextInput
      value={value}
      onChangeText={onChangeText}
      onBlur={onBlur}
      placeholder={placeholder}
      placeholderTextColor="#9A9A9A"
      style={[styles.input, error && styles.inputError]}
    />
    {error ? <Text style={styles.errorText}>{error}</Text> : null}
  </View>
);

const AddressFormScreen = ({ navigation, route }) => {
  const existingAddress = route?.params?.address || null;
  const isEditMode = Boolean(existingAddress?.id);

  const { addAddress, updateAddress, selectAddress } = useAddresses();
  const saving = useRef(false);

  const [values, setValues] = useState({
    houseNumber: existingAddress?.houseNumber || '',
    streetArea: existingAddress?.streetArea || '',
    locality: existingAddress?.locality || '',
    city: existingAddress?.city || '',
    type: existingAddress?.type || 'Home',
    customLabel: existingAddress?.customLabel || '',
  });

  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const errors = useMemo(() => validateFields(values), [values]);
  const isFormValid = Object.keys(errors).length === 0;

  const setField = (key, value) => {
    setValues(prev => ({ ...prev, [key]: value }));
  };

  const markTouched = key => {
    setTouched(prev => ({ ...prev, [key]: true }));
  };

  const getFieldError = key => {
    if (submitted || touched[key]) {
      return errors[key];
    }
    return null;
  };

  const handleSave = () => {
    setSubmitted(true);
    if (!isFormValid) {
      return;
    }
    if (saving.current) {
      return;
    }
    saving.current = true;

    const payload = {
      houseNumber: values.houseNumber.trim(),
      streetArea: values.streetArea.trim(),
      locality: values.locality.trim(),
      city: values.city.trim(),
      type: values.type,
      customLabel: values.type === 'Other' ? values.customLabel.trim() : '',
    };

    if (isEditMode) {
      updateAddress(existingAddress.id, payload);
      selectAddress(existingAddress.id);
    } else {
      addAddress(payload);
    }

    navigation?.goBack?.();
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
        <Text style={styles.headerTitle}>
          {isEditMode ? 'Edit Address' : 'Add New Address'}
        </Text>
      </View>

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Address</Text>

            <FormField
              label="House Number/Tower/Block"
              required
              value={values.houseNumber}
              onChangeText={text => setField('houseNumber', text)}
              onBlur={() => markTouched('houseNumber')}
              placeholder="Tower 4D"
              error={getFieldError('houseNumber')}
            />

            <FormField
              label="Address (Building, Street, Area)"
              required
              value={values.streetArea}
              onChangeText={text => setField('streetArea', text)}
              onBlur={() => markTouched('streetArea')}
              placeholder="14, CR Layout, JP Nagar"
              error={getFieldError('streetArea')}
            />

            <FormField
              label="Locality/Town"
              required
              value={values.locality}
              onChangeText={text => setField('locality', text)}
              onBlur={() => markTouched('locality')}
              placeholder="JP Nagar"
              error={getFieldError('locality')}
            />

            <FormField
              label="City/District"
              value={values.city}
              onChangeText={text => setField('city', text)}
              onBlur={() => markTouched('city')}
              placeholder="Bangalore"
            />

            <AddressTypeChips
              selectedType={values.type}
              customLabel={values.customLabel}
              onSelectType={type => setField('type', type)}
              onChangeCustomLabel={label => setField('customLabel', label)}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <View style={styles.footer}>
        <Pressable
          onPress={handleSave}
          style={({ pressed }) => [
            styles.saveButton,
            pressed && styles.saveButtonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Save Address"
        >
          <Text style={styles.saveButtonText}>Save Address</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default AddressFormScreen;

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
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
    paddingBottom: 24,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F3EAE4',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F1F1F',
    marginBottom: 14,
  },
  fieldGroup: {
    marginBottom: 14,
  },
  fieldLabel: {
    fontSize: 12.5,
    fontWeight: '500',
    color: '#333333',
    marginBottom: 6,
  },
  requiredMark: {
    color: '#F05236',
    fontWeight: '700',
  },
  input: {
    borderWidth: 1,
    borderColor: '#E2E2E2',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#1F1F1F',
    backgroundColor: '#FFFFFF',
  },
  inputError: {
    borderColor: '#D32F2F',
  },
  errorText: {
    fontSize: 11.5,
    color: '#D32F2F',
    marginTop: 4,
  },
  footer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 14,
    borderTopWidth: 1,
    borderTopColor: '#F2E7DF',
  },
  saveButton: {
    backgroundColor: '#F05236',
    borderRadius: 10,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButtonPressed: {
    opacity: 0.9,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 15.5,
    fontWeight: '700',
  },
});
