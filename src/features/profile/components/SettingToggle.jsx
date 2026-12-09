import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AccessibleText from './AccessibleText';

const SettingToggle = ({
  title,
  description,
  value,
  onValueChange,
  icon,
  last = false,
  minHeight = 64,
}) => (
  <View style={[styles.row, { minHeight }]}>
    {icon ? <View style={styles.icon}>{icon}</View> : null}
    <View style={styles.copy}>
      <AccessibleText style={styles.title}>{title}</AccessibleText>
      <AccessibleText style={styles.description}>
        {description}
      </AccessibleText>
    </View>
    <Pressable
      onPress={() => onValueChange(!value)}
      hitSlop={8}
      style={[
        styles.switchTrack,
        value ? styles.switchTrackOn : styles.switchTrackOff,
      ]}
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      accessibilityLabel={title}
    >
      <View
        style={[
          styles.switchThumb,
          value ? styles.switchThumbOn : styles.switchThumbOff,
        ]}
      />
    </Pressable>
    {!last ? <View style={styles.separator} /> : null}
  </View>
);

export default SettingToggle;

const styles = StyleSheet.create({
  row: {
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    position: 'relative',
  },
  icon: {
    width: 20,
    alignItems: 'flex-start',
    justifyContent: 'center',
    marginRight: 4,
  },
  copy: {
    flex: 1,
    paddingRight: 5,
  },
  title: {
    fontSize: 12,
    lineHeight: 15,
    fontWeight: '500',
    color: '#1F1F1F',
  },
  description: {
    marginTop: 2,
    fontSize: 10,
    lineHeight: 13,
    color: '#52606A',
  },
  switchTrack: {
    width: 35,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    paddingHorizontal: 2,
    marginLeft: 5,
  },
  switchTrackOn: {
    backgroundColor: '#0EAF8B',
  },
  switchTrackOff: {
    backgroundColor: '#CECECE',
  },
  switchThumb: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#FFFFFF',
    elevation: 1,
  },
  switchThumbOn: {
    alignSelf: 'flex-end',
  },
  switchThumbOff: {
    alignSelf: 'flex-start',
  },
  separator: {
    position: 'absolute',
    bottom: 0,
    left: 12,
    right: 12,
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#E8E8E8',
  },
});