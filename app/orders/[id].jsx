import React, { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import EtaCard from '../../src/features/orders/components/EtaCard';
import { FeedbackModal } from '../../src/features/orders/components/FeedbackForm';
import InvoiceSection from '../../src/features/orders/components/InvoiceSection';
import OrderScreenHeader, {
  navigateToOrderRoute,
  OrderActionBanner,
} from '../../src/features/orders/components/OrderScreenHeader';
import RejectedBanner, {
  RejectedOrderModal,
} from '../../src/features/orders/components/RejectedBanner';
import RiderCard from '../../src/features/orders/components/RiderCard';
import StatusStepper from '../../src/features/orders/components/StatusStepper';
import SupportMenuModal from '../../src/features/orders/components/SupportMenuModal';
import {
  useInvoiceDownload,
  useOrder,
  useOrderFeedback,
  useReorder,
} from '../../src/features/orders/hooks/useOrder';
import {
  canTrackOrder,
  getOrderCategory,
  normalizeOrderMode,
  normalizeOrderStatus,
} from '../../src/features/orders/hooks/useOrders';

const OrderDetailsScreen = ({ navigation, route, orderId: propOrderId }) => {
  const initialOrder = route?.params?.order || null;
  const resolvedOrderId =
    propOrderId ||
    route?.params?.id ||
    route?.params?.orderId ||
    initialOrder?.id ||
    null;

  const [helpMenuVisible, setHelpMenuVisible] = useState(false);
  const [rejectedModalDismissed, setRejectedModalDismissed] = useState(
    route?.params?.showRejectedModal === false,
  );
  const [feedbackVisible, setFeedbackVisible] = useState(
    Boolean(route?.params?.openFeedback),
  );
  const [browseNotice, setBrowseNotice] = useState(null);

  const { order, isLoading, error, refresh } = useOrder(resolvedOrderId);
  const {
    isReordering,
    reorderError,
    reorderNotice,
    clearReorderFeedback,
    triggerReorder,
  } = useReorder();
  const feedback = useOrderFeedback(resolvedOrderId, {
    initialRating: route?.params?.initialRating,
    initialComment: route?.params?.initialComment,
  });
  const invoiceDownload = useInvoiceDownload();

  const resolvedOrder = order
    ? { ...initialOrder, ...order }
    : initialOrder;

  const mode = normalizeOrderMode(resolvedOrder?.mode);
  const status = resolvedOrder?.status;
  const normalizedStatus = normalizeOrderStatus(status);
  const category = getOrderCategory(status);
  const isCancelled = category === 'cancelled';
  const isCompleted = category === 'completed';
  const showTrackAction = canTrackOrder(resolvedOrder);
  const showRejectedModal =
    (normalizedStatus === 'rejected' && !rejectedModalDismissed) ||
    (route?.params?.showRejectedModal === true && !rejectedModalDismissed);

  const openTracking = () => {
    if (!showTrackAction) {
      return;
    }
    navigateToOrderRoute(navigation, ['TrackOrder', 'orders/[id]/track'], {
      id: resolvedOrderId,
      orderId: resolvedOrderId,
      order: resolvedOrder,
    });
  };

  const handleExploreRestaurants = () => {
    const routeNames = navigation?.getState?.()?.routeNames || [];
    const target = ['Home', '(tabs)/home', 'Search', 'Restaurant'].find(name =>
      routeNames.includes(name),
    );
    if (target && typeof navigation?.navigate === 'function') {
      navigation.navigate(target);
      return;
    }
    setBrowseNotice(
      'Restaurant discovery route is not registered in the current navigator.',
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FDEEE5" />

      <OrderScreenHeader
        title="Order Details"
        onBack={() => navigation?.goBack?.()}
        onHelp={() => setHelpMenuVisible(true)}
      />

      <OrderActionBanner
        message={reorderError || reorderNotice || browseNotice}
        isError={Boolean(reorderError)}
        onDismiss={() => {
          clearReorderFeedback();
          setBrowseNotice(null);
        }}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isLoading && Boolean(resolvedOrder)}
            onRefresh={refresh}
            colors={['#FF5846']}
            tintColor="#FF5846"
          />
        }
      >
        {!resolvedOrderId ? (
          <View style={styles.stateCard}>
            <Text style={styles.stateTitle}>Order Not Found</Text>
            <Text style={styles.stateBody}>
              No order identifier was provided to load details.
            </Text>
          </View>
        ) : isLoading && !resolvedOrder ? (
          <View style={styles.loadingState}>
            <ActivityIndicator size="large" color="#FF5846" />
            <Text style={styles.stateTitle}>Loading order details…</Text>
          </View>
        ) : !resolvedOrder ? (
          <View style={styles.stateCard}>
            <Text style={styles.stateTitle}>Order Details Unavailable</Text>
            <Text style={styles.stateBody}>
              {error || 'Unable to load this order right now.'}
            </Text>
            <Pressable
              onPress={refresh}
              style={styles.retryButton}
              accessibilityRole="button"
            >
              <Text style={styles.retryButtonText}>Retry</Text>
            </Pressable>
          </View>
        ) : (
          <>
            {isCancelled ? (
              showRejectedModal ? (
                <StatusStepper
                  status={status}
                  mode={mode}
                  showRejectedTrack
                />
              ) : (
                <RejectedBanner
                  status={status}
                  reason={
                    resolvedOrder.rejectionReason ||
                    resolvedOrder.cancellationReason
                  }
                />
              )
            ) : (
              <StatusStepper status={status} mode={mode} />
            )}

            <EtaCard
              dateTimeLabel={resolvedOrder.dateTimeLabel}
              orderCode={resolvedOrder.orderCode || `#${resolvedOrderId}`}
              etaText={resolvedOrder.etaText}
              etaMinutes={resolvedOrder.etaMinutes}
              mode={mode}
              status={status}
            />

            <RiderCard order={resolvedOrder} />

            <InvoiceSection
              items={resolvedOrder.items}
              invoice={resolvedOrder.invoice}
              mode={mode}
              showHeader
              showDownloadButton={Boolean(resolvedOrder.invoice)}
              isDownloading={invoiceDownload.isDownloading}
              onDownload={() => invoiceDownload.triggerDownload(resolvedOrderId)}
              downloadError={invoiceDownload.downloadError}
              downloadMessage={invoiceDownload.downloadMessage}
            />

            {error && !resolvedOrder.previewMode ? (
              <View style={styles.noticeCard}>
                <Text style={styles.noticeText}>{error}</Text>
              </View>
            ) : null}
          </>
        )}
      </ScrollView>

      <View style={styles.footer}>
        {showTrackAction ||
        (isCompleted && route?.params?.hideRateFooter !== true) ? (
          <View style={styles.dualFooter}>
            <Pressable
              onPress={
                showTrackAction ? openTracking : () => setFeedbackVisible(true)
              }
              style={styles.trackSecondaryBtn}
              accessibilityRole="button"
            >
              <Text style={styles.trackSecondaryText}>
                {showTrackAction
                  ? 'Track Order'
                  : feedback.isSubmitted || resolvedOrder?.feedbackSubmitted
                  ? 'Rated'
                  : 'Rate Order'}
              </Text>
            </Pressable>
            <Pressable
              onPress={() => triggerReorder(resolvedOrderId, navigation)}
              disabled={!resolvedOrderId || isReordering}
              style={[
                styles.reorderFlexBtn,
                (!resolvedOrderId || isReordering) && styles.disabled,
              ]}
              accessibilityRole="button"
            >
              {isReordering ? (
                <ActivityIndicator size="small" color="#FFFFFF" />
              ) : (
                <Text style={styles.reorderText}>Reorder</Text>
              )}
            </Pressable>
          </View>
        ) : (
          <Pressable
            onPress={() => triggerReorder(resolvedOrderId, navigation)}
            disabled={!resolvedOrderId || isReordering}
            style={[
              styles.reorderButton,
              (!resolvedOrderId || isReordering) && styles.disabled,
            ]}
            accessibilityRole="button"
          >
            {isReordering ? (
              <ActivityIndicator size="small" color="#FFFFFF" />
            ) : (
              <Text style={styles.reorderText}>Reorder</Text>
            )}
          </Pressable>
        )}
      </View>

      <RejectedOrderModal
        visible={showRejectedModal}
        status={status}
        reason={
          resolvedOrder?.rejectionReason || resolvedOrder?.cancellationReason
        }
        onClose={() => setRejectedModalDismissed(true)}
        onExploreRestaurants={handleExploreRestaurants}
      />

      <FeedbackModal
        visible={feedbackVisible}
        rating={feedback.rating}
        onChangeRating={feedback.setRating}
        comment={feedback.comment}
        onChangeComment={feedback.setComment}
        onSubmit={feedback.submit}
        onClose={() => setFeedbackVisible(false)}
        isSubmitting={feedback.isSubmitting}
        submitError={feedback.submitError}
        isSubmitted={feedback.isSubmitted}
      />

      <SupportMenuModal
        menuVisible={helpMenuVisible}
        onCloseMenu={() => setHelpMenuVisible(false)}
        orderId={resolvedOrderId}
        orderCode={resolvedOrder?.orderCode || resolvedOrderId}
      />
    </SafeAreaView>
  );
};

export default OrderDetailsScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FDEEE5',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 14,
    paddingBottom: 20,
    gap: 10,
  },
  loadingState: {
    paddingVertical: 48,
    alignItems: 'center',
  },
  stateCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F1E8E2',
    padding: 18,
    alignItems: 'center',
  },
  stateTitle: {
    marginTop: 8,
    fontSize: 15,
    fontWeight: '700',
    color: '#1F242B',
    textAlign: 'center',
  },
  stateBody: {
    marginTop: 6,
    fontSize: 12,
    lineHeight: 17,
    color: '#687078',
    textAlign: 'center',
  },
  retryButton: {
    marginTop: 14,
    paddingHorizontal: 20,
    paddingVertical: 9,
    borderRadius: 8,
    backgroundColor: '#FF5846',
  },
  retryButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  noticeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#F1E8E2',
    padding: 12,
  },
  noticeText: {
    fontSize: 11,
    color: '#687078',
  },
  footer: {
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 12,
    backgroundColor: '#FDEEE5',
  },
  dualFooter: {
    flexDirection: 'row',
    gap: 10,
  },
  trackSecondaryBtn: {
    flex: 1,
    height: 46,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#F49D92',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  trackSecondaryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF5846',
  },
  reorderFlexBtn: {
    flex: 1,
    height: 46,
    borderRadius: 10,
    backgroundColor: '#FF5846',
    alignItems: 'center',
    justifyContent: 'center',
  },
  reorderButton: {
    height: 46,
    borderRadius: 10,
    backgroundColor: '#FF5846',
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: {
    opacity: 0.55,
  },
  reorderText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
