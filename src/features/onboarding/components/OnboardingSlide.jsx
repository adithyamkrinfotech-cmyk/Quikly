import React from 'react';
import {
  Image,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../../../theme/colors';
import { spacing } from '../../../theme/spacing';
import { typography } from '../../../theme/typography';

/**
 * Full-bleed onboarding slide with light blue sky backdrop, local illustration,
 * large dark hero headline with coral highlights, and description copy.
 */
export function OnboardingSlide({ slide, bottomPanelOffset = 88 }) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const isCompact = width < 360 || height < 680;

  const aspectRatio = slide.imageAspectRatio || 682 / 1024;
  const naturalHeight = width / aspectRatio;
  const bottomPosition = bottomPanelOffset - (slide.bottomBleed ?? 24);

  return (
    <View style={[styles.container, { width }]}>
      <View
        style={[
          styles.imageWrap,
          {
            width,
            height: naturalHeight,
            bottom: bottomPosition,
          },
        ]}
      >
        <Image
          source={slide.image}
          resizeMode="cover"
          style={styles.illustration}
          accessibilityIgnoresInvertColors
        />
      </View>

      <View
        style={[
          styles.textOverlay,
          {
            paddingTop:
              Math.max(insets.top, 16) + (isCompact ? spacing.md : spacing.xl),
          },
        ]}
      >
        <Text
          style={[
            isCompact ? typography.heroTitleCompact : typography.heroTitle,
            styles.title,
          ]}
        >
          {slide.titleParts.map((part, idx) => (
            <Text
              key={idx}
              style={part.highlight ? styles.highlight : styles.titleDefault}
            >
              {part.text}
            </Text>
          ))}
        </Text>

        <Text
          style={[
            typography.body,
            styles.description,
            isCompact && styles.descriptionCompact,
          ]}
        >
          {slide.description}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightBlue,
    overflow: 'hidden',
  },
  imageWrap: {
    position: 'absolute',
    left: 0,
    overflow: 'hidden',
  },
  illustration: {
    width: '100%',
    height: '100%',
  },
  textOverlay: {
    paddingHorizontal: spacing.xl,
    zIndex: 2,
  },
  title: {
    color: colors.textPrimary,
  },
  titleDefault: {
    color: colors.textPrimary,
  },
  highlight: {
    color: colors.primary,
  },
  description: {
    marginTop: spacing.md,
    color: colors.textPrimary,
    maxWidth: '90%',
  },
  descriptionCompact: {
    fontSize: 14,
    lineHeight: 20,
    marginTop: spacing.sm,
  },
});

export default OnboardingSlide;
