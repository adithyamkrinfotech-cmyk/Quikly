import React, { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

const MODES = [
  { key: 'delivery', label: 'Delivery' },
  { key: 'pickup', label: 'Pick Up' },
];

const ModeSwitch = ({
  mode = 'delivery',
  onChangeMode,
  hasSelectedAddress = false,
  onPressAddressAction,
  onPressChangeStore,
  insideCard = false,
}) => {
  const [pickerVisible, setPickerVisible] = useState(false);

  const isPickup = mode === 'pickup';
  const currentLabel = isPickup ? 'Pick Up' : 'Delivery';

  const handleRightPress = () => {
    if (isPickup) {
      onPressChangeStore?.();
      return;
    }
    onPressAddressAction?.();
  };

  const showChangeLabel = isPickup || hasSelectedAddress;
  const rightLabel = showChangeLabel ? 'Change' : '+ Add Address';

  return (
    <View style={[styles.row, insideCard && styles.rowInsideCard]}>
      <Pressable
        onPress={() => setPickerVisible(true)}
        style={styles.modeButton}
        accessibilityRole="button"
        accessibilityLabel={`Order mode ${currentLabel}`}
      >
        <Text style={styles.modeText}>{currentLabel}</Text>
        <View style={styles.chevronDown} />
      </Pressable>

      <Pressable
        onPress={handleRightPress}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel={rightLabel}
      >
        <Text
          style={[
            styles.actionText,
            showChangeLabel ? styles.changeText : styles.addText,
          ]}
        >
          {rightLabel}
        </Text>
      </Pressable>

      <Modal
        visible={pickerVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setPickerVisible(false)}
      >
        <Pressable
          style={styles.backdrop}
          onPress={() => setPickerVisible(false)}
        >
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Select Order Mode</Text>
            {MODES.map(item => {
              const active = mode === item.key;
              return (
                <Pressable
                  key={item.key}
                  onPress={() => {
                    onChangeMode?.(item.key);
                    setPickerVisible(false);
                  }}
                  style={[styles.modalOption, active && styles.modalOptionActive]}
                >
                  <Text
                    style={[
                      styles.modalOptionText,
                      active && styles.modalOptionTextActive,
                    ]}
                  >
                    {item.label}
                  </Text>
                  {active ? <Text style={styles.check}>✓</Text> : null}
                </Pressable>
              );
            })}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
};

export default ModeSwitch;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingHorizontal: 2,
  },
  rowInsideCard: {
    marginBottom: 0,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  modeButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  modeText: {
    fontSize: 13,
    fontWeight: '400',
    color: '#2B2B2B',
  },
  chevronDown: {
    width: 7.5,
    height: 7.5,
    borderRightWidth: 1.4,
    borderBottomWidth: 1.4,
    borderColor: '#3A3A3A',
    transform: [{ rotate: '45deg' }],
    marginLeft: 8,
    marginTop: -3,
  },
  actionText: {
    fontSize: 13.5,
    fontWeight: '500',
  },
  changeText: {
    color: '#1F1F1F',
  },
  addText: {
    color: '#F05236',
    fontWeight: '600',
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F1F1F',
    marginBottom: 12,
  },
  modalOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginBottom: 6,
  },
  modalOptionActive: {
    backgroundColor: '#FFF1ED',
  },
  modalOptionText: {
    fontSize: 14.5,
    fontWeight: '500',
    color: '#333333',
  },
  modalOptionTextActive: {
    color: '#F05236',
    fontWeight: '600',
  },
  check: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F05236',
  },
});
