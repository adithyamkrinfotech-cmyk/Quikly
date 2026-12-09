import { useNavigation } from '@react-navigation/native';
import React, { useCallback } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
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
import { Card } from '../../src/components/ui/Card';
import { Input } from '../../src/components/ui/Input';
import { AddressTypeChips } from '../../src/features/location/components/AddressTypeChips';
import { useAddAddressForm } from '../../src/features/location/hooks/useAddresses';
import { colors } from '../../src/theme/colors';
import { shadows } from '../../src/theme/shadows';
import { radii, spacing } from '../../src/theme/spacing';

/**
 * Screen 3: Add New Address Screen matching the peach/cream background,
 * white rounded Address card, required red asterisks, and fixed bottom Save Address button.
 */
export default function AddressFormScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const handleSaved = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const {
    values,
    errors,
    submitError,
    isSavingAddress,
    updateField,
    handleSaveAddress,
  } = useAddAddressForm({ onSaved: handleSaved });

  return (
    <Screen
      backgroundColor={colors.peachBg}
      statusBarColor={colors.peachBg}
      barStyle="dark-content"
      edges={['top']}
    >
      <KeyboardAvoidingView
        style={styles.root}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Top Header */}
        <View style={styles.header}>
          <Pressable
            onPress={() => navigation.goBack()}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel="Back"
            style={styles.backButton}
          >
            <AppIcon name="chevronLeft" size={20} color={colors.textCharcoal} />
          </Pressable>
          <Text style={styles.headerTitle}>Add New Address</Text>
        </View>

        {/* Scrollable Address Form */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Card style={styles.formCard} elevated>
            <Text style={styles.cardHeading}>Address</Text>

            <View style={styles.fieldsStack}>
              <Input
                label="House Number/Tower/Block"
                required
                value={values.houseNumber}
                onChangeText={text => updateField('houseNumber', text)}
                placeholder="Tower 4D"
                error={errors.houseNumber}
                returnKeyType="next"
                accessibilityLabel="House Number/Tower/Block"
              />

              <Input
                label="Address (Building, Street, Area)"
                required
                value={values.streetAddress}
                onChangeText={text => updateField('streetAddress', text)}
                placeholder="Building, Street, Area"
                error={errors.streetAddress}
                returnKeyType="next"
                accessibilityLabel="Address (Building, Street, Area)"
              />

              <Input
                label="Locality/Town"
                required
                value={values.locality}
                onChangeText={text => updateField('locality', text)}
                placeholder="Locality or Town"
                error={errors.locality}
                returnKeyType="next"
                accessibilityLabel="Locality/Town"
              />

              <Input
                label="City/District"
                required={false}
                value={values.city}
                onChangeText={text => updateField('city', text)}
                placeholder="City or District"
                returnKeyType="done"
                accessibilityLabel="City/District"
              />

              <AddressTypeChips
                selectedType={values.addressType}
                otherLabel={values.otherLabel}
                onSelectType={type => updateField('addressType', type)}
                onChangeOtherLabel={text => updateField('otherLabel', text)}
              />

              {submitError ? (
                <Text style={styles.submitError}>{submitError}</Text>
              ) : null}
            </View>
          </Card>
        </ScrollView>

        {/* Fixed Bottom Save Address Panel */}
        <View
          style={[
            styles.bottomFooter,
            shadows.panel,
            { paddingBottom: Math.max(insets.bottom, spacing.lg) },
          ]}
        >
          <Button
            title="Save Address"
            onPress={handleSaveAddress}
            loading={isSavingAddress}
            accessibilityLabel="Save Address"
            style={styles.saveButton}
          />
        </View>
      </KeyboardAvoidingView>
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
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
  backButton: {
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xs,
    paddingBottom: spacing.xxl,
  },
  formCard: {
    borderRadius: radii.lg + 2,
    padding: spacing.lg + 2,
  },
  cardHeading: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textCharcoal,
    marginBottom: spacing.lg,
  },
  fieldsStack: {
    gap: spacing.lg,
  },
  submitError: {
    fontSize: 12.5,
    color: colors.error,
  },
  bottomFooter: {
    backgroundColor: colors.white,
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  saveButton: {
    borderRadius: radii.md,
  },
});
