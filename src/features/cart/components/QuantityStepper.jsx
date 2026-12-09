import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const QuantityStepper = ({ quantity = 1, onDecrease, onIncrease }) => {
  return (
    <View style={styles.container}>
      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={onDecrease}
        accessibilityRole="button"
        accessibilityLabel="Decrease quantity"
      >
        <Text style={styles.buttonText}>−</Text>
      </Pressable>

      <View style={styles.quantityBox}>
        <Text style={styles.quantity}>{quantity}</Text>
      </View>

      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={onIncrease}
        accessibilityRole="button"
        accessibilityLabel="Increase quantity"
      >
        <Text style={styles.buttonText}>+</Text>
      </Pressable>
    </View>
  );
};

export default QuantityStepper;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F05236',
    borderRadius: 6,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
  },
  button: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  buttonPressed: {
    backgroundColor: '#FFF3F0',
  },
  buttonText: {
    fontSize: 16,
    lineHeight: 18,
    fontWeight: '600',
    color: '#F05236',
  },
  quantityBox: {
    minWidth: 26,
    height: 28,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F05236',
  },
  quantity: {
    textAlign: 'center',
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
