import React, { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

function InstructionIcon({ active = false }) {
  const borderColor = active ? '#F05236' : '#555555';
  return (
    <View style={[styles.docIcon, { borderColor }]}>
      <View style={[styles.docLine, { backgroundColor: borderColor }]} />
      <View
        style={[
          styles.docLine,
          styles.docLineShort,
          { backgroundColor: borderColor },
        ]}
      />
    </View>
  );
}

const InstructionsInput = ({
  mode = 'delivery',
  orderInstructions = '',
  deliveryInstructions = '',
  onSaveOrderInstructions,
  onSaveDeliveryInstructions,
}) => {
  const [activeCategory, setActiveCategory] = useState(null);
  const [draft, setDraft] = useState('');

  const isPickup = mode === 'pickup';
  const hasOrder = Boolean(orderInstructions?.trim());
  const hasDelivery = !isPickup && Boolean(deliveryInstructions?.trim());

  const handleSelectCategory = category => {
    if (activeCategory === category) {
      setActiveCategory(null);
      setDraft('');
      return;
    }
    setActiveCategory(category);
    setDraft(category === 'order' ? orderInstructions : deliveryInstructions);
  };

  const handleSave = () => {
    const trimmed = draft.trim();
    if (activeCategory === 'order') {
      onSaveOrderInstructions?.(trimmed);
    } else if (activeCategory === 'delivery') {
      onSaveDeliveryInstructions?.(trimmed);
    }
    setActiveCategory(null);
    setDraft('');
  };

  const handleRemove = category => {
    if (category === 'order') {
      onSaveOrderInstructions?.('');
    } else if (category === 'delivery') {
      onSaveDeliveryInstructions?.('');
    }
    if (activeCategory === category) {
      setActiveCategory(null);
      setDraft('');
    }
  };

  const renderChip = ({ keyName, addLabel, savedLabel, isSaved }) => {
    const isEditing = activeCategory === keyName;

    return (
      <View
        key={keyName}
        style={[
          styles.chip,
          isEditing && styles.chipEditing,
          isSaved && styles.chipSaved,
        ]}
      >
        <Pressable
          onPress={() => handleSelectCategory(keyName)}
          style={styles.chipMain}
          accessibilityRole="button"
        >
          <InstructionIcon active={isEditing} />
          <Text
            style={[styles.chipText, isEditing && styles.chipTextEditing]}
            numberOfLines={1}
          >
            {isSaved ? savedLabel : addLabel}
          </Text>
        </Pressable>

        {isSaved ? (
          <Pressable
            onPress={() => handleRemove(keyName)}
            hitSlop={8}
            style={styles.removeChipBtn}
            accessibilityRole="button"
            accessibilityLabel={`Remove ${savedLabel}`}
          >
            <Text style={styles.removeChipIcon}>×</Text>
          </Pressable>
        ) : null}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.chipsRow}>
        {renderChip({
          keyName: 'order',
          addLabel: 'Order Instructions',
          savedLabel: 'Order Instruction',
          isSaved: hasOrder,
        })}

        {!isPickup
          ? renderChip({
              keyName: 'delivery',
              addLabel: 'Delivery Instruction',
              savedLabel: 'Delivery Instruction',
              isSaved: hasDelivery,
            })
          : null}
      </View>

      {activeCategory !== null ? (
        <View style={styles.inputSection}>
          <Text style={styles.addLabel}>Add Instruction</Text>
          <View style={styles.inputRow}>
            <TextInput
              value={draft}
              onChangeText={setDraft}
              placeholder={
                activeCategory === 'order'
                  ? 'Add extra sugar packets'
                  : 'Leave at the door'
              }
              placeholderTextColor="#9A9A9A"
              maxLength={140}
              style={styles.textInput}
            />
            <Pressable
              onPress={handleSave}
              hitSlop={8}
              style={styles.saveAction}
              accessibilityRole="button"
            >
              <Text style={styles.saveActionText}>Save</Text>
            </Pressable>
          </View>
        </View>
      ) : null}

      {hasOrder || hasDelivery ? (
        <View style={styles.savedList}>
          {hasOrder ? (
            <Text style={styles.savedLine}>
              <Text style={styles.savedKey}>Order Instruction:  </Text>
              <Text style={styles.savedValue}>{orderInstructions}</Text>
            </Text>
          ) : null}

          {hasDelivery ? (
            <Text style={styles.savedLine}>
              <Text style={styles.savedKey}>Delivery Instruction:  </Text>
              <Text style={styles.savedValue}>{deliveryInstructions}</Text>
            </Text>
          ) : null}
        </View>
      ) : null}
    </View>
  );
};

export default InstructionsInput;

const styles = StyleSheet.create({
  container: {
    paddingTop: 12,
    paddingBottom: 14,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D9D9D9',
    borderRadius: 8,
    paddingVertical: 7,
    paddingHorizontal: 10,
  },
  chipEditing: {
    borderColor: '#F05236',
    backgroundColor: '#FFF7F5',
  },
  chipSaved: {
    backgroundColor: '#FAFAFA',
    borderColor: '#D6D6D6',
  },
  chipMain: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  docIcon: {
    width: 13,
    height: 14,
    borderWidth: 1.2,
    borderRadius: 2.5,
    paddingHorizontal: 2,
    paddingVertical: 2.5,
    justifyContent: 'space-between',
    marginRight: 6,
  },
  docLine: {
    height: 1.2,
    borderRadius: 1,
  },
  docLineShort: {
    width: '65%',
  },
  chipText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#2B2B2B',
  },
  chipTextEditing: {
    color: '#F05236',
    fontWeight: '600',
  },
  removeChipBtn: {
    marginLeft: 6,
    paddingLeft: 2,
  },
  removeChipIcon: {
    fontSize: 15,
    lineHeight: 16,
    color: '#444444',
    fontWeight: '500',
  },
  inputSection: {
    marginTop: 12,
  },
  addLabel: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#2B2B2B',
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: 13.5,
    color: '#1F1F1F',
    backgroundColor: '#FFFFFF',
  },
  saveAction: {
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  saveActionText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#F05236',
  },
  savedList: {
    marginTop: 12,
    gap: 5,
  },
  savedLine: {
    fontSize: 12.5,
    lineHeight: 18,
  },
  savedKey: {
    color: '#555555',
    fontWeight: '500',
  },
  savedValue: {
    color: '#F05236',
    fontWeight: '500',
  },
});
