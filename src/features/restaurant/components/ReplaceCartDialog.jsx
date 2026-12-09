import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppIcon } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { colors } from '../../../theme/colors';
import { radii, spacing } from '../../../theme/spacing';

export function ReplaceCartDialog({
  visible,
  currentRestaurant,
  nextRestaurant,
  onConfirm,
  onCancel,
}) {
  const insets = useSafeAreaInsets();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      statusBarTranslucent
      onRequestClose={onCancel}
    >
      <View style={styles.root}>
        <Pressable
          onPress={onCancel}
          style={styles.backdrop}
          accessibilityRole="button"
          accessibilityLabel="Close replace cart dialog"
        />
        <View
          style={[
            styles.sheet,
            { paddingBottom: Math.max(insets.bottom, spacing.md) },
          ]}
        >
          <View style={styles.handle} />
          <Pressable
            onPress={onCancel}
            style={styles.closeButton}
            accessibilityRole="button"
            accessibilityLabel="Close"
          >
            <AppIcon name="close" size={16} color={colors.textCharcoal} />
          </Pressable>
          <Text style={styles.title}>Replace Cart Item?</Text>
          <Text style={styles.message}>
            Your cart contains dishes from {'{'}
            {currentRestaurant}
            {'}'}. Do you want to discard the cart and add dishes from {'{'}
            {nextRestaurant}
            {'}'}?
          </Text>
          <View style={styles.actions}>
            <Button title="Yes" onPress={onConfirm} style={styles.primary} />
            <Button
              title="No"
              onPress={onCancel}
              variant="secondary"
              style={styles.secondary}
              textStyle={styles.secondaryText}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.backdrop,
  },
  sheet: {
    minHeight: 260,
    backgroundColor: '#FFF3ED',
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
  },
  handle: {
    width: 44,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D5D9DF',
    alignSelf: 'center',
  },
  closeButton: {
    position: 'absolute',
    right: spacing.lg,
    top: spacing.xl,
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#9BA8B5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: colors.textCharcoal,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '600',
    marginTop: spacing.xl + spacing.sm,
  },
  message: {
    color: colors.textCharcoal,
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  actions: {
    gap: spacing.md,
  },
  primary: {
    minHeight: 48,
  },
  secondary: {
    minHeight: 48,
    backgroundColor: colors.white,
    borderColor: colors.primary,
  },
  secondaryText: {
    color: colors.primary,
  },
});

export default ReplaceCartDialog;
