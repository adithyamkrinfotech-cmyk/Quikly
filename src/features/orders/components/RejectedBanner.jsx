import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { normalizeOrderStatus } from '../hooks/useOrders';

function ThumbsDownIcon({ large = false }) {
  return (
    <View style={large ? styles.thumbLargeWrap : styles.thumbSmallWrap}>
      <View style={styles.thumbBodyWrap}>
        <View style={[styles.thumbFist, large && styles.thumbFistLarge]}>
          <View style={styles.thumbTip} />
        </View>
        <View style={[styles.thumbCuff, large && styles.thumbCuffLarge]} />
      </View>
    </View>
  );
}

const RejectedBanner = ({ status, reason }) => {
  const normalized = normalizeOrderStatus(status);
  const title =
    normalized === 'failed'
      ? 'Order Failed'
      : normalized === 'rejected'
      ? 'Order Rejected'
      : 'Order Cancelled';

  const fallbackReason =
    normalized === 'rejected'
      ? 'The restaurant has rejected your order since the items you ordered are out of stock.'
      : 'This order is no longer active. You can review the summary or reorder eligible items.';

  return (
    <View style={styles.inlineRow} accessibilityRole="alert">
      <View style={styles.inlineCircle}>
        <ThumbsDownIcon />
      </View>
      <View style={styles.inlineTextCol}>
        <Text style={styles.inlineTitle}>{title}</Text>
        <Text style={styles.inlineReason}>{reason || fallbackReason}</Text>
      </View>
    </View>
  );
};

export const RejectedOrderModal = ({
  visible,
  status,
  reason,
  onClose,
  onExploreRestaurants,
}) => {
  const normalized = normalizeOrderStatus(status);
  const title =
    normalized === 'failed'
      ? 'Order Failed'
      : normalized === 'cancelled'
      ? 'Order Cancelled'
      : 'Order Rejected';

  const fallbackReason =
    'The restaurant has rejected your order since the items you ordered are out of stock.';

  return (
    <Modal
      visible={Boolean(visible)}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <Pressable style={styles.modalBackdrop} onPress={onClose} />
        <View style={styles.sheet}>
          <View style={styles.dragBar} />

          <Pressable
            onPress={onClose}
            hitSlop={10}
            style={styles.closeBtn}
            accessibilityRole="button"
            accessibilityLabel="Close order rejected dialog"
          >
            <Text style={styles.closeText}>✕</Text>
          </Pressable>

          <View style={styles.sheetBody}>
            <ThumbsDownIcon large />
            <Text style={styles.sheetTitle}>{title}</Text>
            <Text style={styles.sheetReason}>{reason || fallbackReason}</Text>
          </View>

          <Pressable
            onPress={() => {
              onClose?.();
              onExploreRestaurants?.();
            }}
            style={({ pressed }) => [
              styles.exploreButton,
              pressed && styles.exploreButtonPressed,
            ]}
            accessibilityRole="button"
          >
            <Text style={styles.exploreButtonText}>
              Explore Other Restaurants
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
};

export default RejectedBanner;

const styles = StyleSheet.create({
  inlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    gap: 12,
  },
  inlineCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EFE4DC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inlineTextCol: {
    flex: 1,
  },
  inlineTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#D93025',
  },
  inlineReason: {
    marginTop: 2,
    fontSize: 11,
    lineHeight: 15,
    color: '#687078',
  },
  thumbSmallWrap: {
    width: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbLargeWrap: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbBodyWrap: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 3,
  },
  thumbFist: {
    width: 12,
    height: 11,
    borderWidth: 1.6,
    borderColor: '#D93025',
    borderRadius: 3,
  },
  thumbFistLarge: {
    width: 20,
    height: 18,
    borderWidth: 2,
    borderRadius: 4,
  },
  thumbTip: {
    position: 'absolute',
    bottom: -6,
    right: 1,
    width: 4,
    height: 6,
    borderWidth: 1.5,
    borderTopWidth: 0,
    borderColor: '#D93025',
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
    backgroundColor: '#FFF5EF',
  },
  thumbCuff: {
    width: 4,
    height: 9,
    borderWidth: 1.5,
    borderColor: '#D93025',
    borderRadius: 1.5,
  },
  thumbCuffLarge: {
    width: 6,
    height: 14,
    borderWidth: 2,
    borderRadius: 2,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalBackdrop: {
    flex: 1,
  },
  sheet: {
    backgroundColor: '#FFF5EF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 24,
  },
  dragBar: {
    width: 44,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D5D8DC',
    alignSelf: 'center',
    marginBottom: 4,
  },
  closeBtn: {
    alignSelf: 'flex-end',
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: '#B8BFC7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    fontSize: 13,
    color: '#30343A',
  },
  sheetBody: {
    alignItems: 'center',
    paddingHorizontal: 10,
    marginTop: 4,
    marginBottom: 22,
  },
  sheetTitle: {
    marginTop: 14,
    fontSize: 18,
    fontWeight: '600',
    color: '#1F242B',
    textAlign: 'center',
  },
  sheetReason: {
    marginTop: 8,
    fontSize: 12.5,
    lineHeight: 18,
    color: '#3F464E',
    textAlign: 'center',
  },
  exploreButton: {
    height: 46,
    borderRadius: 8,
    backgroundColor: '#FF5846',
    alignItems: 'center',
    justifyContent: 'center',
  },
  exploreButtonPressed: {
    backgroundColor: '#E64B3A',
  },
  exploreButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
