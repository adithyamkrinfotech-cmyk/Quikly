import React, { useRef, useState } from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';
import AccessibleText from '../../profile/components/AccessibleText';

const RedeemCard = ({
  title,
  pointsCost,
  availablePoints,
  eligible,
  onRedeem,
}) => {
  const [isRedeeming, setIsRedeeming] = useState(false);
  const redemptionInProgress = useRef(false);
  const insufficientPoints =
    typeof pointsCost === 'number' &&
    typeof availablePoints === 'number' &&
    pointsCost > availablePoints;
  const disabled =
    isRedeeming ||
    eligible !== true ||
    insufficientPoints ||
    typeof pointsCost !== 'number' ||
    typeof availablePoints !== 'number' ||
    typeof onRedeem !== 'function';

  const confirmRedemption = () => {
    Alert.alert(
      'Redeem points?',
      `Redeem ${pointsCost.toLocaleString('en-IN')} points for ${title}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Redeem',
          onPress: async () => {
            if (redemptionInProgress.current) {
              return;
            }
            redemptionInProgress.current = true;
            setIsRedeeming(true);
            try {
              await onRedeem();
              Alert.alert('Redemption submitted', 'The reward service confirmed your redemption.');
            } catch (error) {
              Alert.alert(
                'Redemption unavailable',
                error instanceof Error
                  ? error.message
                  : 'The redemption could not be completed.',
              );
            } finally {
              redemptionInProgress.current = false;
              setIsRedeeming(false);
            }
          },
        },
      ],
    );
  };

  return (
    <View style={styles.card}>
      <View style={styles.details}>
        <AccessibleText style={styles.title}>{title}</AccessibleText>
        <AccessibleText style={styles.cost}>
          {typeof pointsCost === 'number'
            ? `${pointsCost.toLocaleString('en-IN')} pts`
            : 'Points unavailable'}
        </AccessibleText>
      </View>
      <Pressable
        onPress={confirmRedemption}
        disabled={disabled}
        style={[styles.button, disabled && styles.buttonDisabled]}
        accessibilityRole="button"
        accessibilityState={{ disabled }}
      >
        <AccessibleText style={styles.buttonLabel}>
          {isRedeeming ? 'Please wait' : 'Redeem'}
        </AccessibleText>
      </Pressable>
    </View>
  );
};

export default RedeemCard;

const styles = StyleSheet.create({
  card: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 9,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 7,
    borderWidth: 1,
    borderColor: '#F1E8E2',
  },
  details: {
    flex: 1,
    paddingRight: 8,
  },
  title: {
    fontSize: 8,
    fontWeight: '600',
    color: '#30343A',
  },
  cost: {
    marginTop: 3,
    fontSize: 7,
    color: '#687078',
  },
  button: {
    minWidth: 49,
    minHeight: 27,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 9,
    borderRadius: 5,
    backgroundColor: '#FF5846',
  },
  buttonDisabled: {
    backgroundColor: '#B9B9B9',
  },
  buttonLabel: {
    fontSize: 8,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});