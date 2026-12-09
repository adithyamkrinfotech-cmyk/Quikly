import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  loadOrderSupportOptions,
  submitOrderSupportRequest,
} from '../../../services/api/orders';

const SUPPORT_TOPICS = [
  { id: 'order_delayed', label: 'Order delayed' },
  { id: 'wrong_items', label: 'Wrong items received' },
  { id: 'missing_items', label: 'Missing items' },
  { id: 'payment_issue', label: 'Payment issue' },
  { id: 'order_cancellation', label: 'Order cancellation' },
  { id: 'other', label: 'Other order-related assistance' },
];

const SupportMenuModal = ({
  menuVisible,
  onCloseMenu,
  orderId,
  orderCode,
}) => {
  const [sheetVisible, setSheetVisible] = useState(false);
  const [topics, setTopics] = useState(SUPPORT_TOPICS);
  const [isLoadingTopics, setIsLoadingTopics] = useState(false);
  const [submittingTopicId, setSubmittingTopicId] = useState(null);
  const [supportStatus, setSupportStatus] = useState(null);

  useEffect(() => {
    if (!sheetVisible || !orderId) {
      return;
    }
    let active = true;
    setIsLoadingTopics(true);
    setSupportStatus(null);

    loadOrderSupportOptions(orderId)
      .then(result => {
        if (!active) {
          return;
        }
        if (Array.isArray(result) && result.length > 0) {
          setTopics(result);
        }
      })
      .catch(err => {
        if (!active) {
          return;
        }
        setSupportStatus(
          err instanceof Error
            ? err.message
            : 'Order support service is currently unavailable.',
        );
      })
      .finally(() => {
        if (active) {
          setIsLoadingTopics(false);
        }
      });

    return () => {
      active = false;
    };
  }, [orderId, sheetVisible]);

  const handleOpenContactSupport = () => {
    onCloseMenu?.();
    setSheetVisible(true);
  };

  const handleSelectTopic = async topic => {
    if (submittingTopicId) {
      return;
    }
    setSubmittingTopicId(topic.id);
    setSupportStatus(null);

    try {
      await submitOrderSupportRequest({
        orderId: orderId || orderCode,
        topicId: topic.id,
      });
      setSupportStatus(`Support request submitted for "${topic.label}".`);
    } catch (err) {
      setSupportStatus(
        err instanceof Error
          ? err.message
          : 'Support service is unavailable. Cannot submit ticket yet.',
      );
    } finally {
      setSubmittingTopicId(null);
    }
  };

  return (
    <>
      <Modal
        visible={Boolean(menuVisible)}
        transparent
        animationType="fade"
        onRequestClose={onCloseMenu}
      >
        <Pressable style={styles.popoverBackdrop} onPress={onCloseMenu}>
          <Pressable
            onPress={handleOpenContactSupport}
            style={({ pressed }) => [
              styles.popoverCard,
              pressed && styles.popoverCardPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Contact Support"
          >
            <Text style={styles.popoverText}>Contact Support</Text>
          </Pressable>
        </Pressable>
      </Modal>

      <Modal
        visible={sheetVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setSheetVisible(false)}
      >
        <View style={styles.sheetOverlay}>
          <Pressable
            style={styles.sheetBackdrop}
            onPress={() => setSheetVisible(false)}
          />
          <View style={styles.sheetCard}>
            <View style={styles.dragBar} />
            <View style={styles.sheetHeader}>
              <View style={styles.sheetTitleWrap}>
                <Text style={styles.sheetTitle}>Contact Support</Text>
                <Text style={styles.sheetContext}>
                  Order Context: {orderCode || orderId || 'Unavailable'}
                </Text>
              </View>
              <Pressable
                onPress={() => setSheetVisible(false)}
                hitSlop={10}
                style={styles.closeBtn}
                accessibilityRole="button"
                accessibilityLabel="Close support options"
              >
                <Text style={styles.closeBtnText}>✕</Text>
              </Pressable>
            </View>

            {isLoadingTopics ? (
              <View style={styles.loadingRow}>
                <ActivityIndicator size="small" color="#FF5846" />
                <Text style={styles.loadingText}>
                  Checking support availability…
                </Text>
              </View>
            ) : null}

            <ScrollView
              style={styles.topicsScroll}
              showsVerticalScrollIndicator={false}
            >
              {topics.map(topic => {
                const isBusy = submittingTopicId === topic.id;
                return (
                  <Pressable
                    key={topic.id}
                    onPress={() => handleSelectTopic(topic)}
                    disabled={Boolean(submittingTopicId)}
                    style={({ pressed }) => [
                      styles.topicRow,
                      pressed && styles.topicRowPressed,
                    ]}
                    accessibilityRole="button"
                  >
                    <Text style={styles.topicLabel}>{topic.label}</Text>
                    {isBusy ? (
                      <ActivityIndicator size="small" color="#FF5846" />
                    ) : (
                      <Text style={styles.topicArrow}>›</Text>
                    )}
                  </Pressable>
                );
              })}
            </ScrollView>

            {supportStatus ? (
              <View style={styles.statusBox} accessibilityRole="alert">
                <Text style={styles.statusText}>{supportStatus}</Text>
              </View>
            ) : null}
          </View>
        </View>
      </Modal>
    </>
  );
};

export default SupportMenuModal;

const styles = StyleSheet.create({
  popoverBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.08)',
  },
  popoverCard: {
    position: 'absolute',
    top: 56,
    right: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 18,
    paddingVertical: 14,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.14,
    shadowRadius: 10,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#EFE4DD',
  },
  popoverCardPressed: {
    backgroundColor: '#FFF5F3',
  },
  popoverText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1F242B',
  },
  sheetOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
  },
  sheetBackdrop: {
    flex: 1,
  },
  sheetCard: {
    backgroundColor: '#FFF8F3',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 24,
    maxHeight: '72%',
  },
  dragBar: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D6CCC6',
    alignSelf: 'center',
    marginBottom: 12,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sheetTitleWrap: {
    flex: 1,
    marginRight: 10,
  },
  sheetTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F242B',
  },
  sheetContext: {
    marginTop: 2,
    fontSize: 11,
    color: '#687078',
  },
  closeBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#D8DEE4',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: {
    fontSize: 12,
    color: '#30343A',
  },
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  loadingText: {
    fontSize: 11,
    color: '#687078',
  },
  topicsScroll: {
    maxHeight: 280,
  },
  topicRow: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#F1E8E2',
    paddingHorizontal: 14,
    paddingVertical: 13,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  topicRowPressed: {
    backgroundColor: '#FFF3F0',
  },
  topicLabel: {
    fontSize: 13,
    fontWeight: '500',
    color: '#1F242B',
  },
  topicArrow: {
    fontSize: 18,
    color: '#9AA5B1',
  },
  statusBox: {
    marginTop: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#FAD1CE',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  statusText: {
    fontSize: 11,
    lineHeight: 16,
    color: '#B42318',
  },
});
