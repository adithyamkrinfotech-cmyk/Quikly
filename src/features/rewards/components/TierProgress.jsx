import React from 'react';
import { StyleSheet, View } from 'react-native';
import AccessibleText from '../../profile/components/AccessibleText';

const TierProgress = ({ progress, caption }) => {
  const clampedProgress =
    typeof progress === 'number' && Number.isFinite(progress)
      ? Math.max(0, Math.min(1, progress))
      : 0;

  return (
    <View>
      <View style={styles.track}>
        <View
          style={[
            styles.fill,
            { width: `${Math.round(clampedProgress * 100)}%` },
          ]}
        />
      </View>
      <AccessibleText style={styles.caption}>
        {caption || 'Progress unavailable until loyalty rules are connected.'}
      </AccessibleText>
    </View>
  );
};

export default TierProgress;

const styles = StyleSheet.create({
  track: {
    height: 5,
    borderRadius: 3,
    backgroundColor: '#EFEFEF',
  },
  fill: {
    height: '100%',
    borderRadius: 3,
    backgroundColor: '#F6C84B',
  },
  caption: {
    marginTop: 5,
    fontSize: 7,
    color: '#67727A',
  },
});