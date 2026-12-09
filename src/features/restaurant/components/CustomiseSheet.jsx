import React, { useEffect, useMemo, useState } from 'react';
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { BottomSheet } from '../../../components/ui/BottomSheet';
import { AppIcon } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { colors } from '../../../theme/colors';
import { radii, spacing } from '../../../theme/spacing';
import { NutritionInfo } from './NutritionInfo';
import { OptionGroup } from './OptionGroup';

const DEFAULT_GROUPS = [
  {
    id: 'size',
    title: 'Size',
    required: true,
    options: [
      { id: 'tall', label: 'Iced Tall', price: 0 },
      { id: 'venti', label: 'Iced Venti', price: 80 },
      { id: 'grande', label: 'Iced Grande', price: 40 },
    ],
  },
  {
    id: 'milk',
    title: 'Non-dairy Alternatives/ Milk',
    required: true,
    options: [
      { id: 'regular', label: 'Regular Milk', price: 0 },
      { id: 'almond', label: 'Almond', price: 85 },
      { id: 'skimmed', label: 'Skimmed Milk', price: 0 },
      { id: 'oats', label: 'Oats', price: 85 },
    ],
  },
];

const DEFAULT_SELECTIONS = { size: 'tall', milk: 'regular' };

const LEGACY_GROUPS = [
  {
    id: 'portion',
    title: 'Portion Size',
    required: true,
    options: [
      { id: 'regular', label: 'Regular', price: 0 },
      { id: 'large', label: 'Large', price: 60 },
    ],
  },
  {
    id: 'addons',
    title: 'Add-ons',
    multiple: true,
    options: [
      { id: 'extra_cheese', label: 'Extra Cheese', price: 35 },
      { id: 'dip', label: 'Garlic Dip', price: 25 },
    ],
  },
];

export function CustomiseSheet({
  visible,
  item,
  mode = 'details',
  onClose,
  onConfirmAdd,
}) {
  const [quantity, setQuantity] = useState(1);
  const [selections, setSelections] = useState({});
  const groups = useMemo(
    () =>
      mode === 'quantity'
        ? []
        : item?.optionGroups ||
          (item?.restaurantMenuProduct && item?.category === 'Beverages'
        ? DEFAULT_GROUPS
        : item?.customisable
        ? LEGACY_GROUPS
        : []),
    [item, mode],
  );

  useEffect(() => {
    if (item) {
      setQuantity(1);
      setSelections(
        mode === 'quantity'
          ? {}
          : item.optionGroups
          ? Object.fromEntries(
              item.optionGroups.map(group => [
                group.id,
                group.multiple ? [] : group.options[0]?.id,
              ]),
            )
          : item.restaurantMenuProduct && item.category === 'Beverages'
          ? DEFAULT_SELECTIONS
          : { portion: 'regular', addons: [] },
      );
    }
  }, [item, mode]);

  const selectOption = (group, id) => {
    setSelections(previous => {
      if (group.multiple) {
        const current = previous[group.id] || [];
        return {
          ...previous,
          [group.id]: current.includes(id)
            ? current.filter(optionId => optionId !== id)
            : [...current, id],
        };
      }
      return { ...previous, [group.id]: id };
    });
  };

  const finalPrice = groups.reduce((sum, group) => {
    const selected = selections[group.id];
    const ids = Array.isArray(selected) ? selected : [selected];
    return (
      sum +
      ids.reduce(
        (groupSum, id) =>
          groupSum +
          (group.options.find(option => option.id === id)?.price || 0),
        0,
      )
    );
  }, item?.price || 0);

  const handleConfirm = () => {
    const selectedOptions = {};
    groups.forEach(group => {
      const selected = selections[group.id];
      selectedOptions[group.id] = Array.isArray(selected)
        ? selected
        : group.options.find(option => option.id === selected)?.label;
    });
    onConfirmAdd?.(
      { ...item, price: finalPrice },
      { ...selectedOptions, quantity },
    );
    onClose();
  };

  if (!item) return null;

  if (!item.restaurantMenuProduct) {
    return (
      <BottomSheet
        visible={visible}
        onClose={onClose}
        title={item.dishName || item.name}
      >
        <Text style={styles.legacySubtitle}>{item.restaurantName}</Text>
        {groups.map(group => (
          <View key={group.id} style={styles.legacyGroup}>
            <Text style={styles.legacyGroupTitle}>{group.title}</Text>
            <View style={styles.legacyOptions}>
              {group.options.map(option => {
                const current = selections[group.id];
                const checked = group.multiple
                  ? (current || []).includes(option.id)
                  : current === option.id;
                return (
                  <Pressable
                    key={option.id}
                    onPress={() => selectOption(group, option.id)}
                    style={[
                      styles.legacyOption,
                      checked && styles.legacyOptionSelected,
                    ]}
                    accessibilityRole="button"
                    accessibilityState={{ selected: checked }}
                  >
                    <Text
                      style={[
                        styles.legacyOptionText,
                        checked && styles.legacyOptionTextSelected,
                      ]}
                    >
                      {option.label}
                      {option.price ? ` (+₹${option.price})` : ''}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        ))}
        <Button
          title={`Add to Order • ₹${finalPrice}`}
          onPress={handleConfirm}
          style={styles.confirmButton}
        />
      </BottomSheet>
    );
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View style={styles.modalRoot}>
        <Pressable
          onPress={onClose}
          style={styles.backdrop}
          accessibilityRole="button"
          accessibilityLabel="Close item details"
        />
        <View
          style={[
            styles.sheet,
            mode === 'quantity' && styles.quantitySheet,
          ]}
        >
          <View style={styles.handle} />
          <ScrollView
            style={styles.sheetScroll}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={
              mode === 'quantity'
                ? styles.quantityScrollContent
                : styles.scrollContent
            }
          >
            {mode === 'quantity' ? (
              <View style={styles.quantityHeader}>
                <Image
                  source={item.image}
                  style={styles.quantityImage}
                  resizeMode="cover"
                />
                <View style={[styles.productCopy, styles.quantityProductCopy]}>
                  <Text style={styles.productName}>
                    {item.name || item.dishName}
                  </Text>
                  <Text style={styles.quantityDescription}>
                    {item.description
                      ? `${item.description.replace(/ coming here\.\.\.$/, '')} ${
                          item.detailsDescription ||
                          'This is an expanded card so there is additional content here. It will have collapse link as well which will take it to its original state.'
                        }`
                      : item.detailsDescription ||
                        'This is an expanded card so there is additional content here. It will have collapse link as well which will take it to its original state.'}
                  </Text>
                </View>
                <Pressable
                  onPress={onClose}
                  style={styles.closeButton}
                  accessibilityRole="button"
                  accessibilityLabel="Close"
                >
                  <AppIcon name="close" size={16} color={colors.textCharcoal} />
                </Pressable>
              </View>
            ) : (
              <View style={styles.productHeader}>
                <Image
                  source={item.image}
                  style={styles.productImage}
                  resizeMode="cover"
                />
                <View style={styles.productCopy}>
                  <Text style={styles.productName}>
                    {item.name || item.dishName}
                  </Text>
                  <Text style={styles.description}>
                    {item.detailsDescription ||
                      'This is an expanded card so there is additional content here. It will have a collapse link as well which will take it to its original state.'}
                  </Text>
                  <NutritionInfo />
                </View>
                <Pressable
                  onPress={onClose}
                  style={styles.closeButton}
                  accessibilityRole="button"
                  accessibilityLabel="Close"
                >
                  <AppIcon name="close" size={16} color={colors.textCharcoal} />
                </Pressable>
              </View>
            )}
            {mode !== 'quantity'
              ? groups.map(group => (
                  <OptionGroup
                    key={group.id}
                    group={group}
                    selected={selections[group.id]}
                    onSelect={id => selectOption(group, id)}
                  />
                ))
              : null}
          </ScrollView>

          <View
            style={[
              styles.footer,
              mode !== 'quantity' && styles.detailsFooter,
            ]}
          >
            <View style={styles.quantityControl}>
              <Pressable
                onPress={() => setQuantity(count => Math.max(1, count - 1))}
                style={styles.quantityButton}
                accessibilityRole="button"
                accessibilityLabel="Decrease quantity"
              >
                <Text style={styles.quantitySymbol}>−</Text>
              </Pressable>
              <Text style={styles.quantityValue}>{quantity}</Text>
              <Pressable
                onPress={() => setQuantity(count => count + 1)}
                style={styles.quantityButton}
                accessibilityRole="button"
                accessibilityLabel="Increase quantity"
              >
                <Text style={styles.quantitySymbol}>+</Text>
              </Pressable>
            </View>
            <Pressable
              onPress={handleConfirm}
              style={styles.addButton}
              accessibilityRole="button"
              accessibilityLabel={`Add item, ₹${finalPrice * quantity}`}
            >
              <Text style={styles.addText}>
                Add Item | ₹{finalPrice * quantity}
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalRoot: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.backdrop,
  },
  sheet: {
    maxHeight: '94%',
    backgroundColor: colors.white,
    borderTopLeftRadius: radii.lg,
    borderTopRightRadius: radii.lg,
    paddingTop: spacing.sm,
  },
  quantitySheet: {
    minHeight: 260,
  },
  handle: {
    width: 42,
    height: 3,
    borderRadius: 2,
    backgroundColor: '#C8D0D9',
    alignSelf: 'center',
    marginBottom: spacing.sm,
  },
  sheetScroll: {
    backgroundColor: colors.peachBg,
  },
  scrollContent: {
    paddingBottom: spacing.md,
  },
  quantityScrollContent: {
    paddingBottom: spacing.sm,
  },
  productHeader: {
    minHeight: 156,
    backgroundColor: colors.white,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  quantityHeader: {
    minHeight: 128,
    backgroundColor: colors.white,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  quantityImage: {
    width: 118,
    height: 100,
    borderRadius: radii.sm,
    backgroundColor: '#F3E2D5',
  },
  quantityProductCopy: {
    paddingRight: 0,
  },
  productImage: {
    width: 118,
    height: 100,
    borderRadius: radii.sm,
    backgroundColor: '#F3E2D5',
  },
  productCopy: {
    flex: 1,
    paddingRight: spacing.md,
  },
  productName: {
    color: colors.textCharcoal,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  quantityDescription: {
    color: colors.textSecondary,
    fontSize: 11,
    lineHeight: 15,
  },
  description: {
    color: colors.textSecondary,
    fontSize: 11,
    lineHeight: 16,
  },
  closeButton: {
    position: 'absolute',
    right: spacing.md,
    top: spacing.md,
    width: 32,
    height: 32,
    borderWidth: 1,
    borderColor: '#AEBAC6',
    borderRadius: 18,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    minHeight: 58,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    flexDirection: 'row',
    gap: spacing.md,
    backgroundColor: colors.white,
  },
  detailsFooter: {
    minHeight: 86,
    paddingBottom: spacing.md,
  },
  quantityControl: {
    width: 120,
    height: 40,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: radii.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  quantityButton: {
    width: 40,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantitySymbol: {
    color: colors.primary,
    fontSize: 22,
    lineHeight: 26,
  },
  quantityValue: {
    color: colors.textCharcoal,
    fontSize: 15,
    fontWeight: '600',
  },
  addButton: {
    flex: 1,
    height: 40,
    borderRadius: radii.sm,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  legacySubtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: -spacing.sm,
    marginBottom: spacing.md,
  },
  legacyGroup: {
    marginBottom: spacing.md,
  },
  legacyGroupTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: colors.textCharcoal,
    marginBottom: spacing.sm,
  },
  legacyOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  legacyOption: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    backgroundColor: colors.white,
  },
  legacyOptionSelected: {
    backgroundColor: colors.authCoral,
    borderColor: colors.authCoral,
  },
  legacyOptionText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: colors.textCharcoal,
  },
  legacyOptionTextSelected: {
    color: colors.white,
  },
  confirmButton: {
    backgroundColor: colors.authCoral,
    marginTop: spacing.xs,
  },
});

export default CustomiseSheet;
