import React, { useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { AppIcon } from '../../../components/ui/Badge';
import { colors } from '../../../theme/colors';
import { radii, spacing } from '../../../theme/spacing';

const SUBCATEGORIES = {
  Beverages: [
    'Iced',
    'Brew',
    'Sandwiches',
    'Full Cake',
    'New Arrival',
    'Breakfast',
    'Sundaes',
  ],
  Cakes: ['Slices', 'Pastries'],
};

export function MenuTabs({ visible, categories, onSelect, onClose }) {
  const [expanded, setExpanded] = useState('Beverages');
  const [selected, setSelected] = useState('Iced');

  const selectCategory = value => {
    setSelected(value);
    onSelect(value);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onClose}
          accessibilityLabel="Close menu categories"
          accessibilityRole="button"
        />
        <View style={styles.sheet}>
          <ScrollView showsVerticalScrollIndicator={false}>
            {categories.map((category, index) => {
              const isExpanded = expanded === category;
              return (
                <View key={category}>
                  <Pressable
                    onPress={() =>
                      setExpanded(previous =>
                        previous === category ? null : category,
                      )
                    }
                    style={[
                      styles.categoryHeader,
                      index === 0 && styles.firstCategory,
                    ]}
                    accessibilityRole="button"
                    accessibilityState={{ expanded: isExpanded }}
                  >
                    <Text style={styles.categoryName}>{category}</Text>
                    <AppIcon
                      name={isExpanded ? 'chevronDown' : 'chevronRight'}
                      size={16}
                      color={colors.textCharcoal}
                    />
                  </Pressable>
                  {isExpanded
                    ? (SUBCATEGORIES[category] || []).map(
                        (subCategory, subIndex) => {
                          const active = selected === subCategory;
                          return (
                            <Pressable
                              key={subCategory}
                              onPress={() => selectCategory(subCategory)}
                              style={[
                                styles.subcategory,
                                subIndex === 0 && styles.activeSubcategory,
                              ]}
                              accessibilityRole="button"
                              accessibilityState={{ selected: active }}
                            >
                              <Text
                                style={[
                                  styles.subcategoryName,
                                  active && styles.activeName,
                                ]}
                              >
                                {subCategory}
                              </Text>
                              {active ? (
                                <View style={styles.selectedMark}>
                                  <AppIcon
                                    name="checkCircle"
                                    size={17}
                                    color={colors.primary}
                                  />
                                </View>
                              ) : null}
                            </Pressable>
                          );
                        },
                      )
                    : null}
                </View>
              );
            })}
          </ScrollView>
          <Pressable
            onPress={onClose}
            style={styles.closeButton}
            accessibilityRole="button"
            accessibilityLabel="Close categories"
          >
            <Text style={styles.closeText}>Close</Text>
            <AppIcon name="close" size={15} color={colors.white} />
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: colors.backdrop,
    justifyContent: 'flex-end',
    paddingHorizontal: '15%',
    paddingVertical: spacing.xl,
    paddingBottom: spacing.xxxl + spacing.xxxl + spacing.lg,
  },
  sheet: {
    maxHeight: '57%',
    borderRadius: radii.md,
    backgroundColor: colors.white,
    overflow: 'visible',
  },
  categoryHeader: {
    minHeight: 54,
    paddingHorizontal: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: '#F1F1F1',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  firstCategory: {
    borderTopWidth: 0,
  },
  categoryName: {
    color: colors.textCharcoal,
    fontSize: 12.5,
    fontWeight: '600',
  },
  subcategory: {
    minHeight: 47,
    paddingLeft: spacing.xxxl,
    paddingRight: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  activeSubcategory: {
    backgroundColor: '#F0F1F3',
  },
  subcategoryName: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  activeName: {
    color: colors.textCharcoal,
    fontWeight: '600',
  },
  selectedMark: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButton: {
    position: 'absolute',
    bottom: -50,
    right: 0,
    height: 46,
    backgroundColor: colors.primary,
    borderTopLeftRadius: radii.lg,
    borderBottomLeftRadius: radii.lg,
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  closeText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '600',
  },
});

export default MenuTabs;
