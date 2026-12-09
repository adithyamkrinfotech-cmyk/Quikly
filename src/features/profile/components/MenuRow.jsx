import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AccessibleText from './AccessibleText';

const MenuRow = ({ icon, title, onPress, disabled = false, last = false }) => (
  <Pressable
    onPress={onPress}
    disabled={disabled}
    style={styles.pressable}
    accessibilityRole="button"
    accessibilityState={{ disabled }}
  >
    <AccessibleText style={styles.icon}>{icon}</AccessibleText>
    <AccessibleText style={styles.title}>{title}</AccessibleText>
    <View style={styles.chevron} />
    {!last ? <View style={styles.separator} /> : null}
  </Pressable>
);

export default MenuRow;

const styles = StyleSheet.create({
  pressable: {
    minHeight: 39,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    position: 'relative',
  },
  icon: {
    width: 22,
    fontSize: 17,
    color: '#263D4D',
    textAlign: 'left',
  },
  title: {
    flex: 1,
    fontSize: 12,
    color: '#39434A',
    marginLeft: 6,
  },
  chevron: {
    width: 8,
    height: 8,
    borderRightWidth: 1.5,
    borderTopWidth: 1.5,
    borderColor: '#8D9296',
    transform: [{ rotate: '45deg' }],
    marginRight: 4,
  },
  separator: {
    position: 'absolute',
    bottom: 0,
    left: 40,
    right: 12,
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#E8E8E8',
  },
});