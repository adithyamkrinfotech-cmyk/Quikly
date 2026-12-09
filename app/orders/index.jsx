import React, { useCallback } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import OrderCard from '../../src/features/orders/components/OrderCard';
import OrderScreenHeader, {
  navigateToOrderRoute,
  OrderActionBanner,
} from '../../src/features/orders/components/OrderScreenHeader';
import OrderTabs from '../../src/features/orders/components/OrderTabs';
import { useReorder } from '../../src/features/orders/hooks/useOrder';
import {
  canTrackOrder,
  useOrders,
} from '../../src/features/orders/hooks/useOrders';

function ItemSeparator() {
  return <View style={styles.separator} />;
}

const OrderHistoryScreen = ({ navigation }) => {
  const {
    orders,
    allOrdersCount,
    filter,
    setFilter,
    hasMore,
    isLoading,
    isRefreshing,
    isLoadingMore,
    error,
    refresh,
    loadMore,
  } = useOrders();

  const {
    isReordering,
    reorderError,
    reorderNotice,
    clearReorderFeedback,
    triggerReorder,
  } = useReorder();

  const handleViewDetails = useCallback(
    order => {
      navigateToOrderRoute(navigation, ['OrderDetails', 'orders/[id]'], {
        id: order.id,
        orderId: order.id,
        order,
      });
    },
    [navigation],
  );

  const handleTrackOrder = useCallback(
    order => {
      if (!canTrackOrder(order)) {
        return;
      }
      navigateToOrderRoute(
        navigation,
        ['TrackOrder', 'orders/[id]/track'],
        { id: order.id, orderId: order.id, order },
      );
    },
    [navigation],
  );

  const handleReorder = useCallback(
    order => {
      triggerReorder(order.id, navigation);
    },
    [navigation, triggerReorder],
  );

  const renderOrderItem = useCallback(
    ({ item }) => (
      <OrderCard
        order={item}
        onViewDetails={handleViewDetails}
        onTrackOrder={handleTrackOrder}
        onReorder={handleReorder}
        isReordering={isReordering}
      />
    ),
    [handleReorder, handleTrackOrder, handleViewDetails, isReordering],
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FDEEE5" />

      <OrderScreenHeader
        title="Order History"
        onBack={() => navigation?.goBack?.()}
      />

      {allOrdersCount > 0 ? (
        <OrderTabs value={filter} onChange={setFilter} />
      ) : null}

      <OrderActionBanner
        message={reorderError || reorderNotice}
        isError={Boolean(reorderError)}
        onDismiss={clearReorderFeedback}
      />

      {isLoading && !orders ? (
        <View style={styles.centerState}>
          <ActivityIndicator size="large" color="#FF5846" />
          <Text style={styles.stateTitle}>Loading your orders…</Text>
        </View>
      ) : error && !orders ? (
        <View style={styles.centerState}>
          <View style={styles.stateCard}>
            <Text style={styles.stateTitle}>Order History Unavailable</Text>
            <Text style={styles.stateBody}>{error}</Text>
            <Pressable
              onPress={refresh}
              style={styles.retryButton}
              accessibilityRole="button"
            >
              <Text style={styles.retryButtonText}>Retry</Text>
            </Pressable>
          </View>
        </View>
      ) : (
        <FlatList
          data={orders || []}
          keyExtractor={(item, index) => item.id || item.orderCode || String(index)}
          contentContainerStyle={[
            styles.listContent,
            (!orders || orders.length === 0) && styles.emptyListContainer,
          ]}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={refresh}
              colors={['#FF5846']}
              tintColor="#FF5846"
            />
          }
          renderItem={renderOrderItem}
          ItemSeparatorComponent={ItemSeparator}
          onEndReached={hasMore ? loadMore : undefined}
          onEndReachedThreshold={0.4}
          ListFooterComponent={
            isLoadingMore ? (
              <View style={styles.footerLoader}>
                <ActivityIndicator size="small" color="#FF5846" />
              </View>
            ) : hasMore ? (
              <Pressable onPress={loadMore} style={styles.loadMoreButton}>
                <Text style={styles.loadMoreText}>Load More Orders</Text>
              </Pressable>
            ) : null
          }
          ListEmptyComponent={
            <View style={styles.stateCard}>
              <Text style={styles.stateTitle}>No Orders Found</Text>
              <Text style={styles.stateBody}>
                {filter === 'all'
                  ? 'You have not placed any orders yet.'
                  : `No ${filter} orders to display.`}
              </Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
};

export default OrderHistoryScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FDEEE5',
  },
  listContent: {
    paddingHorizontal: 14,
    paddingBottom: 24,
  },
  emptyListContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  separator: {
    height: 12,
  },
  centerState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  stateCard: {
    width: '100%',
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
  footerLoader: {
    paddingVertical: 14,
  },
  loadMoreButton: {
    marginTop: 12,
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F49D92',
  },
  loadMoreText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FF5846',
  },
});
