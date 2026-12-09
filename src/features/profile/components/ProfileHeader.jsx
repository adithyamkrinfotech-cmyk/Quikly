import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AccessibleText from './AccessibleText';

const ProfileHeader = ({ title, onBack }) => (
  <View style={styles.header}>
    <Pressable
      onPress={onBack}
      hitSlop={10}
      style={styles.backButton}
      accessibilityRole="button"
      accessibilityLabel="Go back"
    >
      <View style={styles.backChevron} />
    </Pressable>
    <AccessibleText style={styles.title}>{title}</AccessibleText>
  </View>
);

export default ProfileHeader;

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 14,
  },
  backButton: {
    width: 30,
    height: 30,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  backChevron: {
    width: 10,
    height: 10,
    borderLeftWidth: 1.8,
    borderBottomWidth: 1.8,
    borderColor: '#1F1F1F',
    transform: [{ rotate: '45deg' }],
    marginLeft: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F1F1F',
    marginLeft: 4,
  },
});