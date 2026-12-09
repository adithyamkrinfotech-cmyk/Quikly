import React from 'react';
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppIcon } from '../../../components/ui/Badge';
import { colors } from '../../../theme/colors';
import { radii, spacing } from '../../../theme/spacing';

const TERMS = [
  'This offer is valid from [start date] to [end date], both days inclusive.',
  'The offer gives [e.g. 20% off / flat ₹100 off] on orders above [minimum order value] placed through the [App name] app.',
  'Use code [CODE] at checkout to avail the offer. The discount will not apply automatically.',
  'Maximum discount per order is capped at [₹amount].',
  'The offer is valid [once per user / once per account / X times per user] during the offer period.',
  'Valid only on orders from participating restaurants and outlets. Availability may vary by location.',
  'The offer cannot be clubbed with any other ongoing offer, coupon, or promotion.',
  'The offer is not applicable on [exclusions — e.g. taxes, delivery fees, packaging charges, tips, or alcohol where applicable].',
  'In case of a cancellation or return, the discount benefit will be forfeited and will not be re-credited.',
  '[App name] reserves the right to modify, extend, or withdraw the offer at any time without prior notice.',
  'The offer is non-transferable and cannot be exchanged for cash or any other alternative.',
];

export function TermsModal({ visible, coupon, onClose }) {
  const insets = useSafeAreaInsets();

  if (!coupon) {
    return null;
  }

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
          accessibilityLabel="Close coupon details"
        />
        <View style={[styles.sheet, { paddingBottom: insets.bottom }]}>
          <View style={styles.handle} />
          <View style={styles.heading}>
            <View style={styles.couponIdentity}>
              <Text style={styles.couponTitle}>{coupon.title}</Text>
              <View style={styles.couponCode}>
                <Text style={styles.couponCodeText}>{coupon.code}</Text>
              </View>
            </View>
            <Pressable
              onPress={onClose}
              style={styles.closeButton}
              accessibilityRole="button"
              accessibilityLabel="Close"
            >
              <AppIcon name="close" size={15} color={colors.textCharcoal} />
            </Pressable>
          </View>
          <ScrollView
            showsVerticalScrollIndicator={false}
            style={styles.detailsScroll}
            contentContainerStyle={styles.detailsContent}
          >
            <Image
              source={require('../../../../assets/images/coupon-promo-reference.png')}
              style={styles.promoImage}
              resizeMode="stretch"
              accessibilityLabel={coupon.bannerText}
            />
            <View style={styles.termsCard}>
              <Text style={styles.termsTitle}>Terms &amp; Conditions</Text>
              {TERMS.map(term => (
                <View key={term} style={styles.termRow}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.termText}>{term}</Text>
                </View>
              ))}
            </View>
          </ScrollView>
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
    height: '82%',
    maxHeight: '82%',
    backgroundColor: colors.peachBg,
    borderTopLeftRadius: radii.lg,
    borderTopRightRadius: radii.lg,
    overflow: 'hidden',
  },
  handle: {
    width: 42,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#B9C1CA',
    alignSelf: 'center',
    marginTop: 9,
    marginBottom: 13,
  },
  heading: {
    minHeight: 75,
    paddingHorizontal: spacing.md,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
  },
  couponIdentity: {
    gap: 7,
  },
  couponTitle: {
    color: colors.textCharcoal,
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '600',
  },
  couponCode: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderStyle: 'dotted',
    borderColor: colors.authCoral,
    borderRadius: 5,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  couponCodeText: {
    color: colors.textCharcoal,
    fontSize: 11,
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
  detailsScroll: {
    flex: 1,
  },
  detailsContent: {
    paddingBottom: spacing.md,
  },
  promoImage: {
    width: '100%',
    aspectRatio: 430 / 185,
  },
  termsCard: {
    marginHorizontal: spacing.md,
    marginTop: spacing.md,
    padding: spacing.md,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: '#E4E6EA',
    backgroundColor: colors.white,
  },
  termsTitle: {
    color: '#26435E',
    fontSize: 12,
    fontWeight: '500',
    marginBottom: spacing.sm,
  },
  termRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingRight: 2,
  },
  bullet: {
    color: '#8290A2',
    fontSize: 11,
    lineHeight: 14,
    marginRight: 5,
  },
  termText: {
    flex: 1,
    color: '#7D8B9D',
    fontSize: 10,
    lineHeight: 14,
  },
});

export default TermsModal;
