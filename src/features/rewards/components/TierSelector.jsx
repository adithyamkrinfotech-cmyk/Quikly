import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AccessibleText from '../../profile/components/AccessibleText';

const TIERS = ['Silver', 'Gold', 'Platinum'];

const TierSelector = ({ value, onChange }) => (
  <View style={styles.container}>
    {TIERS.map(tier => {
      const selected = value === tier;
      return (
        <Pressable
          key={tier}
          onPress={() => onChange(tier)}
          style={[styles.option, selected && styles.selectedOption]}
          accessibilityRole="button"
          accessibilityState={{ selected }}
          accessibilityLabel={`Preview ${tier} tier`}
        >
          <AccessibleText
            style={[styles.label, selected && styles.selectedLabel]}
          >
            {tier}
          </AccessibleText>
        </Pressable>
      );
    })}
  </View>
);

export default TierSelector;

const styles = StyleSheet.create({
  container: {
    minHeight: 29,
    flexDirection: 'row',
    padding: 2,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F3D9D0',
  },
  option: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
  },
  selectedOption: {
    backgroundColor: '#FF5846',
  },
  label: {
    fontSize: 8,
    color: '#59616A',
  },
  selectedLabel: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
