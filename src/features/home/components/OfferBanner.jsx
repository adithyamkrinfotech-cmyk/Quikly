import React, { useRef } from 'react';
import {
  FlatList,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { colors } from '../../../theme/colors';
import { radii, spacing } from '../../../theme/spacing';

export function OfferBanner({ title, subtitle, image }) {
  return (
    <View style={styles.bannerSlide}>
      <View style={styles.textCol}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>

      <Image
        source={image}
        resizeMode="contain"
        style={styles.foodImage}
        accessibilityIgnoresInvertColors
      />
    </View>
  );
}

/**
 * Horizontally swipeable hero promotional banner carousel with 4 pagination dots.
 */
export function PromoBannerCarousel({
  banners = [],
  activeIndex = 0,
  onChangeIndex,
}) {
  const { width } = useWindowDimensions();
  const listRef = useRef(null);

  const handleMomentumScrollEnd = event => {
    const offsetX = event?.nativeEvent?.contentOffset?.x || 0;
    const nextIndex = Math.round(offsetX / Math.max(width, 1));
    if (nextIndex !== activeIndex && nextIndex >= 0 && nextIndex < banners.length) {
      onChangeIndex?.(nextIndex);
    }
  };

  const handlePressDot = index => {
    onChangeIndex?.(index);
    listRef.current?.scrollToIndex?.({ index, animated: true });
  };

  return (
    <View style={styles.carouselWrap}>
      <FlatList
        ref={listRef}
        data={banners}
        keyExtractor={item => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        renderItem={({ item }) => (
          <View style={{ width }}>
            <OfferBanner
              title={item.title}
              subtitle={item.subtitle}
              image={item.image}
            />
          </View>
        )}
      />

      <View style={styles.dotsRow}>
        {banners.map((banner, index) => {
          const isActive = index === activeIndex;
          return (
            <Pressable
              key={banner.id}
              onPress={() => handlePressDot(index)}
              hitSlop={6}
              accessibilityRole="button"
              accessibilityLabel={`Banner slide ${index + 1}`}
            >
              <View
                style={[
                  styles.dot,
                  isActive ? styles.dotActive : styles.dotInactive,
                ]}
              />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

/**
 * Horizontally scrollable promotional offer cards (e.g. "save 20% on your next order").
 */
export function OfferBannerCarousel({ offers = [], onPressOffer }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.offerScroll}
    >
      {offers.map(offer => (
        <Pressable
          key={offer.id}
          onPress={() => onPressOffer?.(offer)}
          style={({ pressed }) => [
            styles.offerCard,
            { backgroundColor: offer.bgColor || '#7A946E' },
            pressed && styles.offerPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel={offer.text}
        >
          <View
            style={[
              styles.offerGradientRight,
              { backgroundColor: offer.accentColor || '#3E5E55' },
            ]}
          />
          <View style={styles.offerTextCol}>
            <Text style={styles.offerText}>{offer.text}</Text>
          </View>
          <Image
            source={offer.image}
            resizeMode="cover"
            style={styles.offerImage}
            accessibilityIgnoresInvertColors
          />
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  carouselWrap: {
    marginTop: spacing.xs,
  },
  bannerSlide: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xs,
  },
  textCol: {
    flex: 1,
    paddingRight: spacing.sm,
  },
  title: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700',
    color: colors.textCharcoal,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 13.5,
    lineHeight: 19,
    color: colors.textSecondary,
    marginTop: spacing.xs + 2,
  },
  foodImage: {
    width: 158,
    height: 142,
    marginRight: -spacing.sm,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: spacing.xs,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  dotActive: {
    backgroundColor: colors.textCharcoal,
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  dotInactive: {
    backgroundColor: '#D1D5DB',
  },
  offerScroll: {
    paddingLeft: spacing.xl,
    paddingRight: spacing.md,
  },
  offerCard: {
    width: 316,
    height: 134,
    borderRadius: radii.lg,
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: spacing.lg + 2,
    paddingRight: spacing.sm,
    marginRight: spacing.md,
    position: 'relative',
  },
  offerGradientRight: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: '52%',
    opacity: 0.72,
  },
  offerPressed: {
    opacity: 0.92,
  },
  offerTextCol: {
    flex: 1,
    paddingRight: spacing.sm,
    zIndex: 1,
  },
  offerText: {
    fontSize: 15.5,
    lineHeight: 21,
    fontWeight: '700',
    color: colors.white,
  },
  offerImage: {
    width: 122,
    height: 122,
    borderRadius: 61,
    zIndex: 1,
  },
});

export default OfferBanner;
