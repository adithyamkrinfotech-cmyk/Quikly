import React from 'react';
import {
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppIcon } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { colors } from '../../../theme/colors';
import { radii, spacing } from '../../../theme/spacing';

const NOTICE_COPY = {
  delivery: {
    title: 'Delivery Currently Unavailable',
    description:
      'This restaurant is currently not taking delivery orders. You can use a different mode or explore other restaurants',
  },
  item: {
    title: 'Item Currently Unavailable',
    description:
      'This restaurant is currently not taking delivery orders. You can use a different mode or explore other restaurants',
  },
  closing: {
    title: 'Restaurant Is About To Close',
    description:
      'This restaurant is currently not taking delivery orders. You can use a different mode or explore other restaurants',
  },
};

const NOTICE_ILLUSTRATIONS = {
  delivery: require('../../../../assets/images/restaurant-reference-delivery.png'),
  item: require('../../../../assets/images/restaurant-reference-item-unavailable.png'),
  closing: require('../../../../assets/images/restaurant-reference-closing.png'),
};

function NoticeIllustration({ type }) {
  return (
    <View style={styles.illustration}>
      <Image
        source={NOTICE_ILLUSTRATIONS[type] || NOTICE_ILLUSTRATIONS.delivery}
        resizeMode="contain"
        style={styles.illustrationImage}
      />
    </View>
  );
}

export function ClosedBanner({
  visible,
  type = 'delivery',
  onClose,
  onStay,
  onExplore,
}) {
  const insets = useSafeAreaInsets();
  const content = NOTICE_COPY[type] || NOTICE_COPY.delivery;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View style={styles.root}>
        <Pressable
          onPress={onClose}
          style={styles.backdrop}
          accessibilityRole="button"
          accessibilityLabel="Close availability notice"
        />
        <View
          style={[
            styles.sheet,
            { paddingBottom: Math.max(insets.bottom, spacing.md) },
          ]}
        >
          <View style={styles.handle} />
          <Pressable
            onPress={onClose}
            style={styles.closeButton}
            accessibilityRole="button"
            accessibilityLabel="Close"
          >
            <AppIcon name="close" size={16} color={colors.textCharcoal} />
          </Pressable>
          <NoticeIllustration type={type} />
          <Text style={styles.title}>{content.title}</Text>
          <Text style={styles.description}>{content.description}</Text>
          <View style={styles.actions}>
            <Button
              title="Stay on Restaurant"
              onPress={onStay}
              style={styles.primaryButton}
            />
            <Button
              title="Explore Other Restaurants"
              onPress={onExplore}
              variant="secondary"
              style={styles.secondaryButton}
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
    minHeight: 420,
    backgroundColor: '#FFF3ED',
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
  },
  handle: {
    alignSelf: 'center',
    width: 44,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D5D9DF',
  },
  closeButton: {
    position: 'absolute',
    right: spacing.lg,
    top: spacing.xl + 2,
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#9BA8B5',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  illustration: {
    height: 170,
    alignItems: 'center',
    justifyContent: 'center',
  },
  illustrationImage: {
    width: 150,
    height: 150,
  },
  title: {
    textAlign: 'center',
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '600',
    color: colors.textCharcoal,
  },
  description: {
    textAlign: 'center',
    fontSize: 13,
    lineHeight: 19,
    color: colors.textCharcoal,
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
  },
  actions: {
    gap: spacing.md,
  },
  primaryButton: {
    minHeight: 48,
  },
  secondaryButton: {
    minHeight: 48,
    backgroundColor: colors.white,
    borderColor: colors.primary,
  },
  secondaryText: {
    color: colors.primary,
  },
});

export default ClosedBanner;
