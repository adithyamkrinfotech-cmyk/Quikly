import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import AccessibleText from './AccessibleText';

const ServiceNotice = ({ loading, message, onRetry }) => (
  <View style={styles.container} accessibilityLiveRegion="polite">
    {loading ? <ActivityIndicator size="small" color="#FF5846" /> : null}
    <AccessibleText style={styles.message}>
      {loading ? 'Loading…' : message}
    </AccessibleText>
    {!loading && onRetry ? (
      <Pressable
        onPress={onRetry}
        style={styles.retry}
        accessibilityRole="button"
      >
        <AccessibleText style={styles.retryLabel}>Retry</AccessibleText>
      </Pressable>
    ) : null}
  </View>
);

export default ServiceNotice;

const styles = StyleSheet.create({
  container: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  message: {
    flexShrink: 1,
    fontSize: 9,
    lineHeight: 13,
    color: '#687078',
    textAlign: 'center',
  },
  retry: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  retryLabel: {
    fontSize: 9,
    fontWeight: '600',
    color: '#FF5846',
  },
});
