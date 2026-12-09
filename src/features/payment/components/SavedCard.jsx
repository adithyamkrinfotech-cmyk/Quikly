import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

function BankIcon({ brand }) {
  const isAmex = brand === 'amex';
  const bgColor = isAmex ? '#006FCF' : '#1155A6';
  const label = isAmex ? 'AMEX' : 'JP';

  return (
    <View style={[styles.badge, { backgroundColor: bgColor }]}>
      <Text style={[styles.badgeText, isAmex && styles.amexText]}>{label}</Text>
    </View>
  );
}

const SavedCard = ({ card, selected = false, onSelect, showDivider = true }) => {
  return (
    <Pressable
      onPress={() => onSelect?.(card.id)}
      style={({ pressed }) => [
        styles.row,
        showDivider && styles.divider,
        pressed && styles.pressed,
      ]}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      accessibilityLabel={`${card.bankName} ending ${card.maskedNumber}`}
    >
      <View style={styles.left}>
        <BankIcon brand={card.brand} />
        <Text style={styles.cardTitle} numberOfLines={1}>
          {card.bankName}{' '}
          <Text style={styles.pipe}>|</Text>{' '}
          {card.maskedNumber}
        </Text>
      </View>

      <View
        style={[
          styles.radioOuter,
          selected ? styles.radioOuterActive : styles.radioOuterInactive,
        ]}
      >
        {selected ? <View style={styles.radioInner} /> : null}
      </View>
    </Pressable>
  );
};

export default SavedCard;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: '#F2ECE7',
  },
  pressed: {
    opacity: 0.8,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingRight: 12,
  },
  badge: {
    width: 28,
    height: 20,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  badgeText: {
    fontSize: 9.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  amexText: {
    fontSize: 7.5,
    letterSpacing: 0.2,
  },
  cardTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: '#1F1F1F',
  },
  pipe: {
    color: '#AAAAAA',
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterActive: {
    borderColor: '#F05236',
  },
  radioOuterInactive: {
    borderColor: '#CFCFCF',
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#F05236',
  },
});
