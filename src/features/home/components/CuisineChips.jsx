import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors } from '../../../theme/colors';
import { spacing } from '../../../theme/spacing';

/**
 * Horizontally scrollable circular food categories row (Biryani, Chicken, Pizza, Burger, Biryani).
 */
export function FoodCategoryList({
  categories = [],
  selectedCategoryId = null,
  onSelectCategory,
}) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      {categories.map(category => {
        const isSelected = selectedCategoryId === category.id;
        return (
          <Pressable
            key={category.id}
            onPress={() => onSelectCategory?.(category)}
            style={({ pressed }) => [
              styles.item,
              pressed && styles.pressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel={category.name}
          >
            <View
              style={[
                styles.imageRing,
                isSelected && styles.imageRingSelected,
              ]}
            >
              <Image
                source={category.image}
                resizeMode="cover"
                style={styles.image}
                accessibilityIgnoresInvertColors
              />
            </View>
            <Text
              style={[styles.label, isSelected && styles.labelSelected]}
              numberOfLines={1}
            >
              {category.name}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing.xl,
    gap: spacing.lg,
  },
  item: {
    alignItems: 'center',
    width: 66,
  },
  pressed: {
    opacity: 0.85,
  },
  imageRing: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.white,
    padding: 2,
    borderWidth: 1.5,
    borderColor: '#F3DFD4',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageRingSelected: {
    borderColor: colors.authCoral,
    borderWidth: 2,
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 28,
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.textSecondary,
    marginTop: 6,
    textAlign: 'center',
  },
  labelSelected: {
    color: colors.authCoral,
    fontWeight: '700',
  },
});

export default FoodCategoryList;
