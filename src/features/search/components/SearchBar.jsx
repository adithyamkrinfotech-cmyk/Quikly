import React from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { AppIcon } from '../../../components/ui/Badge';
import { colors } from '../../../theme/colors';
import { radii, spacing } from '../../../theme/spacing';

export function SearchBar({
  value,
  onChangeText,
  placeholder = 'Search for restaurants near you',
  autoFocus = false,
  style,
}) {
  return (
    <View style={[styles.container, style]}>
      <AppIcon name="search" size={18} color={colors.textCharcoal} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        returnKeyType="search"
        autoFocus={autoFocus}
        accessibilityLabel="Search for restaurants near you"
        style={styles.input}
      />
      {value ? (
        <Pressable
          onPress={() => onChangeText?.('')}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Clear search"
          style={styles.clearBtn}
        >
          <Text style={styles.clearText}>✕</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 48,
    backgroundColor: colors.white,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: '#EFE6E0',
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  input: {
    flex: 1,
    fontSize: 14.5,
    color: colors.textCharcoal,
    paddingVertical: 0,
  },
  clearBtn: {
    padding: 2,
  },
  clearText: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '600',
  },
});

export default SearchBar;
