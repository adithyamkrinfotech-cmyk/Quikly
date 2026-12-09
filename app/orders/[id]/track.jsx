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
import EtaCard from '../../../src/features/orders/components/EtaCard';
import { FeedbackModal } from '../../../src/features/orders/components/FeedbackForm';
import InvoiceSection from '../../../src/features/orders/components/InvoiceSection';
import OrderScreenHeader, {
  OrderActionBanner,
} from '../../../src/features/orders/components/OrderScreenHeader';
import RejectedBanner, {
  RejectedOrderModal,
} from '../../../src/features/orders/components/RejectedBanner';
import RiderCard from '../../../src/features/orders/components/RiderCard';
import StatusStepper from '../../../src/features/orders/components/StatusStepper';
import SupportMenuModal from '../../../src/features/orders/components/SupportMenuModal';
import TrackingMapPanel from '../../../src/features/orders/components/TrackingMapPanel';
import {
  useInvoiceDownload,
  useOrder,
  useOrderFeedback,
  useReorder,
} from '../../../src/features/orders/hooks/useOrder';
import {
  getOrderCategory,
  normalizeOrderMode,
  normalizeOrderStatus,
} from '../../../src/features/orders/hooks/useOrders';
import { useOrderTracking } from '../../../src/features/orders/hooks/useOrderTracking';

const TrackOrderScreen = ({ navigation, route, orderId: propOrderId }) => {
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

  const {
    order,
    isLoading: isLoadingOrder,
    error: orderError,
    refresh: refreshOrder,
  } = useOrder(resolvedOrderId);

  const resolvedOrder = order
    ? { ...initialOrder, ...order }
    : initialOrder;

  const {
    tracking,
    isLoading: isLoadingTracking,
    error: trackingError,
    connectionState,
    isStale,
    locationPermission,
    requestLocationPermission,
    refresh: refreshTracking,
  } = useOrderTracking(resolvedOrderId, { initialOrder: resolvedOrder });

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

  const mergedOrder = resolvedOrder
    ? {
        ...resolvedOrder,
        ...(tracking || {}),
        rider: tracking?.rider ?? resolvedOrder.rider ?? null,
      }
    : tracking;

  const mode = normalizeOrderMode(mergedOrder?.mode);
  const isPickup = mode === 'pickup';
  const status = mergedOrder?.status;
  const normalizedStatus = normalizeOrderStatus(status);
  const category = getOrderCategory(status);
  const isCancelled = category === 'cancelled';
  const isCompleted = category === 'completed';
  const showRejectedModal =
    (normalizedStatus === 'rejected' && !rejectedModalDismissed) ||
    (route?.params?.showRejectedModal === true && !rejectedModalDismissed);

  const handleRefreshAll = () => {
    refreshOrder();
    refreshTracking();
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

  const renderContent = () => {
    if (!resolvedOrderId) {
      return (
        <View style={styles.stateCard}>
          <Text style={styles.stateTitle}>Order Not Found</Text>
          <Text style={styles.stateBody}>
            No order identifier was supplied for tracking.
          </Text>
        </View>
      );
    }

    if (isLoadingOrder && isLoadingTracking && !mergedOrder) {
      return (
        <View style={styles.loadingState}>
          <ActivityIndicator size="large" color="#FF5846" />
          <Text style={styles.stateTitle}>Loading tracking details…</Text>
        </View>
      );
    }

    if (!mergedOrder) {
      return (
        <View style={styles.stateCard}>
          <Text style={styles.stateTitle}>Tracking Unavailable</Text>
          <Text style={styles.stateBody}>
            {trackingError ||
              orderError ||
              'Unable to load order tracking right now.'}
          </Text>
          <Pressable
            onPress={handleRefreshAll}
            style={styles.retryButton}
            accessibilityRole="button"
          >
            <Text style={styles.retryButtonText}>Retry</Text>
          </Pressable>
        </View>
      );
    }

    return (
      <>
        {!isPickup && !isCancelled ? (
          <TrackingMapPanel
            tracking={tracking}
            isLoading={isLoadingTracking}
            error={trackingError}
            connectionState={connectionState}
            locationPermission={locationPermission}
            onRequestPermission={requestLocationPermission}
            onRetry={refreshTracking}
          />
        ) : null}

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
                mergedOrder.rejectionReason || mergedOrder.cancellationReason
              }
            />
          )
        ) : (
          <StatusStepper status={status} mode={mode} />
        )}

        <EtaCard
          dateTimeLabel={mergedOrder.dateTimeLabel}
          orderCode={mergedOrder.orderCode || `#${resolvedOrderId}`}
          etaText={mergedOrder.etaText}
          etaMinutes={mergedOrder.etaMinutes}
          mode={mode}
          status={status}
          isStale={isStale}
        />

        <RiderCard order={mergedOrder} />

        <InvoiceSection
          items={mergedOrder.items}
          invoice={mergedOrder.invoice}
          mode={mode}
          showHeader
          showDownloadButton={Boolean(mergedOrder.invoice)}
          isDownloading={invoiceDownload.isDownloading}
          onDownload={() => invoiceDownload.triggerDownload(resolvedOrderId)}
          downloadError={invoiceDownload.downloadError}
          downloadMessage={invoiceDownload.downloadMessage}
        />

        {trackingError && !mergedOrder.previewMode ? (
          <View style={styles.noticeCard}>
            <Text style={styles.noticeTitle}>Live tracking unavailable</Text>
            <Text style={styles.noticeBody}>{trackingError}</Text>
          </View>
        ) : null}
      </>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FDEEE5" />

      <OrderScreenHeader
        title="Track Order"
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
            refreshing={isLoadingTracking && Boolean(mergedOrder)}
            onRefresh={handleRefreshAll}
            colors={['#FF5846']}
            tintColor="#FF5846"
          />
        }
      >
        {renderContent()}
      </ScrollView>

      <View style={styles.footer}>
        {isCompleted ? (
          <View style={styles.dualFooter}>
            <Pressable
              onPress={() => setFeedbackVisible(true)}
              style={styles.rateSecondaryBtn}
              accessibilityRole="button"
            >
              <Text style={styles.rateSecondaryText}>
                {feedback.isSubmitted || mergedOrder?.feedbackSubmitted
                  ? 'Rated'
                  : 'Rate Order'}
              </Text>
            </Pressable>
            <Pressable
              onPress={() => triggerReorder(resolvedOrderId, navigation)}
              disabled={!resolvedOrderId || isReordering}
              style={({ pressed }) => [
                styles.reorderFlexBtn,
                (!resolvedOrderId || isReordering) && styles.reorderDisabled,
                pressed &&
                  resolvedOrderId &&
                  !isReordering &&
                  styles.reorderPressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel="Reorder items"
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
            style={({ pressed }) => [
              styles.reorderButton,
              (!resolvedOrderId || isReordering) && styles.reorderDisabled,
              pressed &&
                resolvedOrderId &&
                !isReordering &&
                styles.reorderPressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Reorder items"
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
          mergedOrder?.rejectionReason || mergedOrder?.cancellationReason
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
        orderCode={mergedOrder?.orderCode || resolvedOrderId}
      />
    </SafeAreaView>
  );
};

export default TrackOrderScreen;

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
  noticeTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#30343A',
  },
  noticeBody: {
    marginTop: 3,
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
  rateSecondaryBtn: {
    flex: 1,
    height: 46,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#F49D92',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rateSecondaryText: {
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
  reorderPressed: {
    backgroundColor: '#E64B3A',
  },
  reorderDisabled: {
    opacity: 0.55,
  },
  reorderText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
