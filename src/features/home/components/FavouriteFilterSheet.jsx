import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Modal,
  PanResponder,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppIcon } from '../../../components/ui/Badge';
import { colors } from '../../../theme/colors';
import { radii, spacing } from '../../../theme/spacing';

const CUISINES = [
  'Indian',
  'Mexican',
  'Italian',
  'Mughlai',
  'Japanese',
  'Chinese',
  'Turkish',
];
const PRICE_MAX = 20;

function DualRangeSlider({ value, onChange }) {
  const width = useRef(1);
  const range = useRef(value);
  const onChangeRef = useRef(onChange);
  const activeThumb = useRef('min');
  const updateAtRef = useRef(null);

  range.current = value;
  onChangeRef.current = onChange;
  updateAtRef.current = (x, thumb) => {
    const candidate = Math.round(
      Math.max(0, Math.min(1, x / Math.max(width.current, 1))) * PRICE_MAX,
    );
    const [min, max] = range.current;
    const next =
      thumb === 'min'
        ? [Math.min(candidate, max), max]
        : [min, Math.max(candidate, min)];
    onChangeRef.current(next);
  };

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: (_, gesture) => Math.abs(gesture.dx) > 1,
        onPanResponderGrant: event => {
          const x = event.nativeEvent.locationX;
          const position = (x / Math.max(width.current, 1)) * PRICE_MAX;
          const [min, max] = range.current;
          activeThumb.current =
            Math.abs(position - min) <= Math.abs(position - max)
              ? 'min'
              : 'max';
          updateAtRef.current?.(x, activeThumb.current);
        },
        onPanResponderMove: event => {
          updateAtRef.current?.(
            event.nativeEvent.locationX,
            activeThumb.current,
          );
        },
      }),
    [],
  );

  const minPosition = `${(value[0] / PRICE_MAX) * 100}%`;
  const selectedWidth = `${((value[1] - value[0]) / PRICE_MAX) * 100}%`;
  const maxPosition = `${(value[1] / PRICE_MAX) * 100}%`;

  return (
    <View style={styles.sliderWrap}>
      <View
        onLayout={event => {
          width.current = event.nativeEvent.layout.width;
        }}
        style={styles.sliderHitArea}
        {...panResponder.panHandlers}
        accessibilityRole="adjustable"
        accessibilityLabel={`Price range ${value[0]} to ${value[1]}`}
      >
        <View style={styles.sliderTrack} />
        <View
          style={[
            styles.sliderSelectedTrack,
            { left: minPosition, width: selectedWidth },
          ]}
        />
        <View style={[styles.sliderMarker, { left: minPosition }]}>
          <Text style={styles.sliderBubble}>
            {String(value[0]).padStart(2, '0')}
          </Text>
          <View style={styles.sliderThumb} />
        </View>
        <View style={[styles.sliderMarker, { left: maxPosition }]}>
          <Text style={styles.sliderBubble}>
            {String(value[1]).padStart(2, '0')}
          </Text>
          <View style={styles.sliderThumb} />
        </View>
      </View>
      <View style={styles.sliderLabels}>
        {[0, 4, 8, 12, 16, 20].map(tick => (
          <Text key={tick} style={styles.sliderLabel}>
            {tick}
          </Text>
        ))}
      </View>
    </View>
  );
}

export function FavouriteFilterSheet({
  visible,
  initialCuisines,
  initialPriceRange,
  onClose,
  onApply,
}) {
  const insets = useSafeAreaInsets();
  const [selectedCuisines, setSelectedCuisines] = useState(initialCuisines);
  const [priceRange, setPriceRange] = useState(initialPriceRange);

  useEffect(() => {
    if (visible) {
      setSelectedCuisines(initialCuisines);
      setPriceRange(initialPriceRange);
    }
  }, [visible, initialCuisines, initialPriceRange]);

  const toggleCuisine = cuisine => {
    setSelectedCuisines(current =>
      current.includes(cuisine)
        ? current.filter(item => item !== cuisine)
        : [...current, cuisine],
    );
  };

  const resetFilters = () => {
    setSelectedCuisines([]);
    setPriceRange([0, PRICE_MAX]);
  };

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
          accessibilityLabel="Close filters"
        />
        <View style={[styles.sheet, { paddingBottom: insets.bottom }]}>
          <View style={styles.header}>
            <View style={styles.handle} />
            <View style={styles.headerRow}>
              <Text style={styles.headerTitle}>Filter</Text>
              <Pressable
                onPress={onClose}
                style={styles.closeButton}
                accessibilityRole="button"
                accessibilityLabel="Close"
              >
                <AppIcon name="close" size={15} color={colors.textCharcoal} />
              </Pressable>
            </View>
          </View>
          <View style={styles.body}>
            <View style={styles.groupCard}>
              <Text style={styles.groupTitle}>Cuisine</Text>
              <View style={styles.divider} />
              <View style={styles.optionsGrid}>
                {CUISINES.map(cuisine => {
                  const selected = selectedCuisines.includes(cuisine);
                  return (
                    <Pressable
                      key={cuisine}
                      onPress={() => toggleCuisine(cuisine)}
                      style={styles.cuisineOption}
                      accessibilityRole="checkbox"
                      accessibilityState={{ checked: selected }}
                    >
                      <View
                        style={[
                          styles.checkbox,
                          selected && styles.checkboxSelected,
                        ]}
                      >
                        {selected ? (
                          <AppIcon
                            name="checkCircle"
                            size={12}
                            color={colors.textCharcoal}
                          />
                        ) : null}
                      </View>
                      <Text style={styles.cuisineLabel}>{cuisine}</Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <View style={styles.groupCard}>
              <Text style={styles.groupTitle}>Price</Text>
              <View style={styles.divider} />
              <DualRangeSlider value={priceRange} onChange={setPriceRange} />
            </View>
          </View>
          <View style={styles.footer}>
            <Pressable
              onPress={resetFilters}
              style={styles.resetButton}
              accessibilityRole="button"
            >
              <Text style={styles.resetText}>Reset Filters</Text>
            </Pressable>
            <Pressable
              onPress={() =>
                onApply({ cuisines: selectedCuisines, priceRange })
              }
              style={styles.applyButton}
              accessibilityRole="button"
            >
              <Text style={styles.applyText}>Apply filters</Text>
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
    height: '60%',
    backgroundColor: colors.peachBg,
    borderTopLeftRadius: radii.lg,
    borderTopRightRadius: radii.lg,
    overflow: 'hidden',
  },
  header: {
    height: 72,
    paddingTop: 9,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.white,
  },
  handle: {
    alignSelf: 'center',
    width: 42,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#B9C1CA',
  },
  headerRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    color: colors.textCharcoal,
    fontSize: 14,
    fontWeight: '600',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#AEBAC6',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  body: {
    flex: 1,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
    gap: spacing.md,
  },
  groupCard: {
    padding: spacing.md,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: '#E4E6EA',
    backgroundColor: colors.white,
  },
  groupTitle: {
    color: colors.textCharcoal,
    fontSize: 13,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    borderBottomWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#D5D9E1',
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: spacing.xs,
  },
  cuisineOption: {
    width: '33.333%',
    minHeight: 27,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  checkbox: {
    width: 19,
    height: 19,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#AEBAC6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxSelected: {
    backgroundColor: colors.textCharcoal,
    borderColor: colors.textCharcoal,
  },
  cuisineLabel: {
    color: colors.textCharcoal,
    fontSize: 10,
  },
  sliderWrap: {
    paddingTop: 2,
  },
  sliderHitArea: {
    height: 54,
    justifyContent: 'center',
    position: 'relative',
  },
  sliderTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: '#E1E1E1',
  },
  sliderSelectedTrack: {
    position: 'absolute',
    top: '50%',
    marginTop: -3,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#777777',
  },
  sliderMarker: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 32,
    marginLeft: -16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sliderBubble: {
    position: 'absolute',
    top: 0,
    minWidth: 26,
    paddingHorizontal: 3,
    paddingVertical: 3,
    borderRadius: 5,
    overflow: 'hidden',
    backgroundColor: '#777777',
    color: colors.white,
    textAlign: 'center',
    fontSize: 10,
    fontWeight: '500',
  },
  sliderThumb: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D0D0D0',
    backgroundColor: colors.white,
    marginBottom: 8,
  },
  sliderLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 1,
  },
  sliderLabel: {
    color: '#B0B5BC',
    fontSize: 9,
  },
  footer: {
    minHeight: 76,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.white,
  },
  resetButton: {
    flex: 1,
    height: 42,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: '#9EABC0',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  resetText: {
    color: colors.textCharcoal,
    fontSize: 12,
    fontWeight: '600',
  },
  applyButton: {
    flex: 1,
    height: 42,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.darkButton,
  },
  applyText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
});

export default FavouriteFilterSheet;
