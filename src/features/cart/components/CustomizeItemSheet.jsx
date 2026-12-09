import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import QuantityStepper from './QuantityStepper';

export const SIZE_OPTIONS = [
  { id: 'iced-tall', label: 'Iced Tall', price: 0 },
  { id: 'iced-venti', label: 'Iced Venti', price: 80 },
  { id: 'iced-grande', label: 'Iced Grande', price: 40 },
];

export const MILK_OPTIONS = [
  { id: 'regular-milk', label: 'Regular Milk', price: 0 },
  { id: 'almond', label: 'Almond', price: 85 },
  { id: 'skimmed-milk', label: 'Skimmed Milk', price: 0 },
  { id: 'oats', label: 'Oats', price: 85 },
];

function VegSquareIcon() {
  return (
    <View style={styles.vegBox}>
      <View style={styles.vegDot} />
    </View>
  );
}

function RadioOptionRow({ option, selected, onSelect }) {
  return (
    <Pressable
      onPress={onSelect}
      style={({ pressed }) => [
        styles.optionRow,
        pressed && styles.optionRowPressed,
      ]}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
    >
      <View style={styles.optionLeft}>
        <VegSquareIcon />
        <Text style={styles.optionLabel}>{option.label}</Text>
      </View>

      <View style={styles.optionRight}>
        {option.price > 0 ? (
          <Text style={styles.optionPrice}>₹ {option.price}</Text>
        ) : null}
        <View
          style={[
            styles.radioOuter,
            selected ? styles.radioOuterActive : styles.radioOuterInactive,
          ]}
        >
          {selected ? <View style={styles.radioInner} /> : null}
        </View>
      </View>
    </Pressable>
  );
}

function CustomizationSection({
  title,
  options,
  selectedId,
  onSelect,
  hasError,
}) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <View
          style={[
            styles.requiredBadge,
            hasError && styles.requiredBadgeError,
          ]}
        >
          <Text
            style={[
              styles.requiredBadgeText,
              hasError && styles.requiredBadgeTextError,
            ]}
          >
            Required
          </Text>
        </View>
      </View>

      <Text style={styles.sectionSubtitle}>Select any 1 option</Text>

      <View style={styles.optionsList}>
        {options.map(option => (
          <RadioOptionRow
            key={option.id}
            option={option}
            selected={selectedId === option.id}
            onSelect={() => onSelect(option.id)}
          />
        ))}
      </View>
    </View>
  );
}

const CustomizeItemSheet = ({ visible, item, onClose, onAddItem }) => {
  const insets = useSafeAreaInsets();
  const [rendered, setRendered] = useState(visible);
  const slideAnim = useRef(new Animated.Value(visible ? 0 : 1)).current;
  const fadeAnim = useRef(new Animated.Value(visible ? 1 : 0)).current;

  const [selectedSizeId, setSelectedSizeId] = useState(
    item?.selectedSizeId || SIZE_OPTIONS[0].id,
  );
  const [selectedMilkId, setSelectedMilkId] = useState(
    item?.selectedMilkId || MILK_OPTIONS[0].id,
  );
  const [quantity, setQuantity] = useState(item?.quantity || 1);
  const [imageFailed, setImageFailed] = useState(false);
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    if (visible && item) {
      setSelectedSizeId(item.selectedSizeId || SIZE_OPTIONS[0].id);
      setSelectedMilkId(item.selectedMilkId || MILK_OPTIONS[0].id);
      setQuantity(item.quantity || 1);
      setImageFailed(false);
      setValidationError('');
    }
  }, [visible, item]);

  useEffect(() => {
    if (visible) {
      setRendered(true);
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 220,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: false,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 260,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]).start();
    } else if (rendered) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 180,
          easing: Easing.in(Easing.cubic),
          useNativeDriver: false,
        }),
        Animated.timing(slideAnim, {
          toValue: 1,
          duration: 210,
          easing: Easing.in(Easing.cubic),
          useNativeDriver: true,
        }),
      ]).start(({ finished }) => {
        if (finished) {
          setRendered(false);
        }
      });
    }
  }, [visible, rendered, slideAnim, fadeAnim]);

  const selectedSize = useMemo(
    () => SIZE_OPTIONS.find(opt => opt.id === selectedSizeId) || null,
    [selectedSizeId],
  );
  const selectedMilk = useMemo(
    () => MILK_OPTIONS.find(opt => opt.id === selectedMilkId) || null,
    [selectedMilkId],
  );

  const basePrice = Number(item?.basePrice ?? item?.price ?? 375);
  const unitPrice =
    basePrice +
    Number(selectedSize?.price || 0) +
    Number(selectedMilk?.price || 0);
  const totalPrice = unitPrice * quantity;

  const handleConfirm = () => {
    if (!selectedSize || !selectedMilk) {
      setValidationError('Please select 1 option from each required section.');
      return;
    }

    onAddItem?.({
      itemId: item.id,
      selectedSize,
      selectedMilk,
      quantity,
      unitPrice,
    });
    onClose?.();
  };

  if (!rendered) {
    return null;
  }

  const backdropColor = fadeAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.65)'],
  });

  const translateY = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 520],
  });

  return (
    <Modal
      visible={rendered}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <Animated.View
        style={[styles.container, { backgroundColor: backdropColor }]}
      >
        <Pressable style={styles.backdropPress} onPress={onClose} />

        <Animated.View
          style={[
            styles.sheet,
            {
              transform: [{ translateY }],
            },
          ]}
        >
          <View style={styles.dragHandle} />

          <View style={styles.itemDetailsSection}>
            <View style={styles.itemImageWrapper}>
              {item?.imageUri && !imageFailed ? (
                <Image
                  source={{ uri: item.imageUri }}
                  style={styles.itemImage}
                  resizeMode="cover"
                  onError={() => setImageFailed(true)}
                />
              ) : (
                <View style={styles.imageFallback}>
                  <Text style={styles.imageFallbackText}>
                    {item?.name?.slice(0, 2).toUpperCase() || 'CM'}
                  </Text>
                </View>
              )}
            </View>

            <View style={styles.itemInfo}>
              <View style={styles.itemTitleRow}>
                <Text style={styles.itemName} numberOfLines={1}>
                  {item?.name || 'Caramel Macchiato'}
                </Text>
                <Pressable
                  onPress={onClose}
                  hitSlop={10}
                  style={styles.closeButton}
                  accessibilityRole="button"
                  accessibilityLabel="Close customization sheet"
                >
                  <Text style={styles.closeText}>×</Text>
                </Pressable>
              </View>

              <Text style={styles.itemDescription}>
                {item?.description ||
                  'Rich espresso blended with steamed milk, sweet vanilla flavor, and buttery caramel drizzle.'}
              </Text>

              <Text style={styles.metaText}>
                • {item?.nutritionInfo || '28 kcal, 6g Protein, 38g Carbs'}
              </Text>
              <Text style={styles.metaText}>
                • {item?.allergenInfo || 'Contains gluten, Mustard, Milk'}
              </Text>
            </View>
          </View>

          <View style={styles.headerDivider} />

          <ScrollView
            style={styles.scrollArea}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <CustomizationSection
              title="Size"
              options={SIZE_OPTIONS}
              selectedId={selectedSizeId}
              onSelect={id => {
                setSelectedSizeId(id);
                setValidationError('');
              }}
              hasError={Boolean(validationError) && !selectedSize}
            />

            <View style={styles.sectionDivider} />

            <CustomizationSection
              title="Non-dairy Alternatives/ Milk"
              options={MILK_OPTIONS}
              selectedId={selectedMilkId}
              onSelect={id => {
                setSelectedMilkId(id);
                setValidationError('');
              }}
              hasError={Boolean(validationError) && !selectedMilk}
            />

            {validationError ? (
              <Text style={styles.validationText}>{validationError}</Text>
            ) : null}
          </ScrollView>

          <View
            style={[
              styles.footer,
              { paddingBottom: Math.max(insets.bottom, 12) + 4 },
            ]}
          >
            <QuantityStepper
              quantity={quantity}
              onDecrease={() => setQuantity(prev => Math.max(1, prev - 1))}
              onIncrease={() => setQuantity(prev => prev + 1)}
            />

            <Pressable
              onPress={handleConfirm}
              style={({ pressed }) => [
                styles.addButton,
                pressed && styles.addButtonPressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel={`Add Item for rupees ${totalPrice}`}
            >
              <Text style={styles.addButtonText}>
                Add Item | ₹ {totalPrice}
              </Text>
            </Pressable>
          </View>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
};

export default CustomizeItemSheet;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdropPress: {
    ...StyleSheet.absoluteFillObject,
  },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '85%',
    paddingTop: 10,
    elevation: 16,
  },
  dragHandle: {
    alignSelf: 'center',
    width: 38,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D4D4D4',
    marginBottom: 12,
  },
  itemDetailsSection: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingBottom: 14,
  },
  itemImageWrapper: {
    width: 78,
    height: 78,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#F5EDE6',
    marginRight: 12,
  },
  itemImage: {
    width: '100%',
    height: '100%',
  },
  imageFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5E4D7',
  },
  imageFallbackText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#A15C38',
  },
  itemInfo: {
    flex: 1,
  },
  itemTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  itemName: {
    flex: 1,
    fontSize: 17,
    fontWeight: '700',
    color: '#1F1F1F',
    paddingRight: 8,
  },
  closeButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#CCCCCC',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  closeText: {
    fontSize: 18,
    lineHeight: 20,
    color: '#444444',
  },
  itemDescription: {
    fontSize: 12,
    lineHeight: 16.5,
    color: '#666666',
    marginBottom: 6,
  },
  metaText: {
    fontSize: 11.5,
    lineHeight: 16,
    color: '#4F4F4F',
  },
  headerDivider: {
    height: 1,
    backgroundColor: '#EFE7E2',
  },
  scrollArea: {
    flexGrow: 0,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  section: {
    marginBottom: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F1F1F',
  },
  requiredBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#D0D0D0',
    backgroundColor: '#FAFAFA',
  },
  requiredBadgeError: {
    borderColor: '#D32F2F',
    backgroundColor: '#FFF2F2',
  },
  requiredBadgeText: {
    fontSize: 11,
    fontWeight: '500',
    color: '#555555',
  },
  requiredBadgeTextError: {
    color: '#D32F2F',
  },
  sectionSubtitle: {
    fontSize: 12,
    color: '#777777',
    marginTop: 2,
    marginBottom: 10,
  },
  optionsList: {
    gap: 12,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 2,
  },
  optionRowPressed: {
    opacity: 0.75,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  vegBox: {
    width: 14,
    height: 14,
    borderWidth: 1.3,
    borderColor: '#2E8B57',
    borderRadius: 3,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  vegDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#2E8B57',
  },
  optionLabel: {
    fontSize: 13.5,
    color: '#2B2B2B',
    fontWeight: '500',
  },
  optionRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  optionPrice: {
    fontSize: 13,
    color: '#444444',
    fontWeight: '500',
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterActive: {
    borderColor: '#F05236',
  },
  radioOuterInactive: {
    borderColor: '#CCCCCC',
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#F05236',
  },
  sectionDivider: {
    height: 1,
    backgroundColor: '#EFEFEF',
    marginVertical: 14,
  },
  validationText: {
    marginTop: 10,
    fontSize: 12.5,
    color: '#D32F2F',
    fontWeight: '500',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingTop: 12,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F0EAE5',
  },
  addButton: {
    flex: 1,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#F05236',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonPressed: {
    opacity: 0.9,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
