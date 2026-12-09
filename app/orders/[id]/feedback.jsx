import React from 'react';
import { ScrollView, StatusBar, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FeedbackForm from '../../../src/features/orders/components/FeedbackForm';
import OrderScreenHeader from '../../../src/features/orders/components/OrderScreenHeader';
import { useOrderFeedback } from '../../../src/features/orders/hooks/useOrder';

const OrderFeedbackScreen = ({ navigation, route, orderId: propOrderId }) => {
  const resolvedOrderId =
    propOrderId ||
    route?.params?.id ||
    route?.params?.orderId ||
    route?.params?.order?.id ||
    null;

  const {
    rating,
    setRating,
    comment,
    setComment,
    isSubmitting,
    submitError,
    isSubmitted,
    submit,
  } = useOrderFeedback(resolvedOrderId, {
    initialRating: route?.params?.initialRating,
    initialComment: route?.params?.initialComment,
  });

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FDEEE5" />

      <OrderScreenHeader
        title="Order Feedback"
        onBack={() => navigation?.goBack?.()}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <FeedbackForm
          rating={rating}
          onChangeRating={setRating}
          comment={comment}
          onChangeComment={setComment}
          onSubmit={submit}
          onClose={() => navigation?.goBack?.()}
          isSubmitting={isSubmitting}
          submitError={submitError}
          isSubmitted={isSubmitted}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default OrderFeedbackScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FDEEE5',
  },
  content: {
    flexGrow: 1,
    justifyContent: 'flex-end',
  },
});
