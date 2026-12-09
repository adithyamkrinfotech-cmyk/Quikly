import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  getOrderCategory,
  normalizeOrderMode,
  normalizeOrderStatus,
} from '../hooks/useOrders';

const DELIVERY_STAGES = [
  { key: 'pending', label: 'Order\nPending' },
  { key: 'accepted', label: 'Order\nAccepted' },
  { key: 'food_ready', label: 'Food\nReady' },
  { key: 'dispatched', label: 'Food\nDispatched' },
  { key: 'delivered', label: 'Food\nDelivered' },
];

const PICKUP_STAGES = [
  { key: 'pending', label: 'Order\nPending' },
  { key: 'accepted', label: 'Order\nAccepted' },
  { key: 'food_ready', label: 'Food\nReady' },
  { key: 'picked_up', label: 'Picked\nUp' },
];

const REJECTED_STAGES = [
  { key: 'pending', label: 'Order\nPending' },
  { key: 'rejected', label: 'Order\nRejected' },
];

function getStageIndex(stages, normalizedStatus) {
  if (normalizedStatus === 'completed') {
    return stages.length - 1;
  }
  const idx = stages.findIndex(stage => stage.key === normalizedStatus);
  return idx >= 0 ? idx : 0;
}

function StageGlyph({ stageKey, isCurrent, isGreen }) {
  const tone = isGreen ? 'green' : isCurrent ? 'active' : 'muted';

  if (stageKey === 'delivered' || stageKey === 'picked_up') {
    return (
      <View
        style={[
          styles.checkMark,
          tone === 'green' && styles.checkMarkGreen,
          tone === 'active' && styles.checkMarkActive,
        ]}
      />
    );
  }

  if (stageKey === 'pending') {
    return (
      <View
        style={[
          styles.clockRing,
          tone === 'green' && styles.strokeGreen,
          tone === 'active' && styles.strokeActive,
        ]}
      >
        <View
          style={[
            styles.clockHand,
            tone === 'green' && styles.fillGreen,
            tone === 'active' && styles.fillActive,
          ]}
        />
      </View>
    );
  }

  return (
    <View
      style={[
        styles.innerDot,
        tone === 'green' && styles.fillGreen,
        tone === 'active' && styles.fillActive,
      ]}
    />
  );
}

const StatusStepper = ({ status, mode, showRejectedTrack = false }) => {
  const normalizedMode = normalizeOrderMode(mode);
  const normalizedStatus = normalizeOrderStatus(status);
  const category = getOrderCategory(normalizedStatus);

  if (category === 'cancelled' && !showRejectedTrack) {
    return null;
  }

  const isRejectedTrack = category === 'cancelled' && showRejectedTrack;
  const stages = isRejectedTrack
    ? REJECTED_STAGES
    : normalizedMode === 'pickup'
    ? PICKUP_STAGES
    : DELIVERY_STAGES;

  const isFullyCompleted = category === 'completed';
  const activeIndex = isRejectedTrack
    ? 0
    : getStageIndex(stages, normalizedStatus);

  return (
    <View style={styles.card}>
      <View style={styles.trackRow}>
        {stages.map((stage, index) => {
          const isCompleted =
            !isRejectedTrack &&
            (isFullyCompleted || index < activeIndex);
          const isCurrent = !isFullyCompleted && index === activeIndex;
          const isGreen = isCompleted || isFullyCompleted;
          const isLast = index === stages.length - 1;

          return (
            <React.Fragment key={stage.key}>
              <View style={styles.stageCol}>
                <View
                  style={[
                    styles.circle,
                    isGreen && styles.circleGreen,
                    isCurrent && !isGreen && styles.circleCurrent,
                  ]}
                >
                  <StageGlyph
                    stageKey={stage.key}
                    isCurrent={isCurrent}
                    isGreen={isGreen}
                  />
                </View>
                <Text
                  style={[
                    styles.stageLabel,
                    (isCurrent || isGreen) && styles.stageLabelActive,
                  ]}
                >
                  {stage.label}
                </Text>
              </View>
              {!isLast ? (
                <View
                  style={[
                    styles.connector,
                    isFullyCompleted || index < activeIndex
                      ? styles.connectorGreen
                      : null,
                  ]}
                />
              ) : null}
            </React.Fragment>
          );
        })}
      </View>
    </View>
  );
};

export default StatusStepper;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: '#F1E8E2',
  },
  trackRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  stageCol: {
    flex: 1,
    alignItems: 'center',
  },
  circle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1.4,
    borderColor: '#D8DEE4',
    backgroundColor: '#F8F9FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleGreen: {
    borderColor: '#28965A',
    backgroundColor: '#E8F7EE',
  },
  circleCurrent: {
    borderColor: '#1F242B',
    backgroundColor: '#FFFFFF',
    borderWidth: 1.8,
  },
  clockRing: {
    width: 13,
    height: 13,
    borderRadius: 6.5,
    borderWidth: 1.5,
    borderColor: '#9AA5B1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  strokeGreen: {
    borderColor: '#28965A',
  },
  strokeActive: {
    borderColor: '#1F242B',
  },
  clockHand: {
    width: 2,
    height: 5,
    borderRadius: 1,
    backgroundColor: '#9AA5B1',
    marginBottom: 2,
  },
  fillGreen: {
    backgroundColor: '#28965A',
  },
  fillActive: {
    backgroundColor: '#1F242B',
  },
  innerDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#9AA5B1',
  },
  checkMark: {
    width: 10,
    height: 6,
    borderLeftWidth: 1.8,
    borderBottomWidth: 1.8,
    borderColor: '#9AA5B1',
    transform: [{ rotate: '-45deg' }],
    marginBottom: 2,
  },
  checkMarkGreen: {
    borderColor: '#28965A',
  },
  checkMarkActive: {
    borderColor: '#1F242B',
  },
  connector: {
    flex: 0.45,
    height: 1.5,
    backgroundColor: '#CBD2D9',
    marginTop: 14,
    marginHorizontal: -6,
  },
  connectorGreen: {
    backgroundColor: '#76C79A',
  },
  stageLabel: {
    marginTop: 6,
    fontSize: 9.5,
    lineHeight: 12,
    textAlign: 'center',
    color: '#8A929A',
  },
  stageLabelActive: {
    fontWeight: '700',
    color: '#1F242B',
  },
});
