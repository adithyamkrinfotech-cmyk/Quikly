import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import SavedCard from './SavedCard';

function OptionIcon({ type }) {
  if (type === 'wallets') {
    return (
      <View style={styles.optionIconBox}>
        <View style={styles.walletInner} />
      </View>
    );
  }
  if (type === 'sodexo') {
    return (
      <View style={styles.optionIconBox}>
        <View style={styles.cardStripe} />
      </View>
    );
  }
  return (
    <View style={styles.optionIconBox}>
      <Text style={styles.rupeeGlyph}>₹</Text>
    </View>
  );
}

const PaymentMethodList = ({
  cards = [],
  selectedCardId,
  onSelectCard,
  onPressAddCard,
  moreOptions = [],
  selectedOtherId,
  onSelectOtherOption,
}) => {
  return (
    <View>
      <Text style={styles.sectionHeading}>Credit & Debit Cards</Text>

      <View style={styles.card}>
        {cards.map(card => (
          <SavedCard
            key={card.id}
            card={card}
            selected={selectedCardId === card.id}
            onSelect={onSelectCard}
            showDivider
          />
        ))}

        <Pressable
          onPress={onPressAddCard}
          style={({ pressed }) => [
            styles.addCardRow,
            pressed && styles.pressed,
          ]}
          accessibilityRole="button"
        >
          <View style={styles.plusBox}>
            <Text style={styles.plusText}>+</Text>
          </View>
          <View style={styles.addCardTextGroup}>
            <Text style={styles.addCardTitle}>Add New Card</Text>
            <Text style={styles.addCardSubtitle}>Save and Pay via Cards</Text>
          </View>
        </Pressable>
      </View>

      <Text style={styles.sectionHeading}>More Payment Options</Text>

      <View style={styles.moreList}>
        {moreOptions.map(option => {
          const isSelected = selectedOtherId === option.id;
          return (
            <Pressable
              key={option.id}
              onPress={() => onSelectOtherOption?.(option)}
              style={({ pressed }) => [
                styles.moreCard,
                isSelected && styles.moreCardSelected,
                pressed && styles.pressed,
              ]}
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected }}
            >
              <View style={styles.moreLeft}>
                <OptionIcon type={option.iconType} />
                <View style={styles.moreTextGroup}>
                  <Text
                    style={[
                      styles.moreTitle,
                      isSelected && styles.moreTitleSelected,
                    ]}
                  >
                    {option.title}
                  </Text>
                  {option.subtitle ? (
                    <Text style={styles.moreSubtitle}>{option.subtitle}</Text>
                  ) : null}
                </View>
              </View>

              <View style={styles.chevronRight} />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

export default PaymentMethodList;

const styles = StyleSheet.create({
  sectionHeading: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F1F1F',
    marginTop: 18,
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#F3EAE4',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  addCardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  plusBox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 1.3,
    borderColor: '#F2A393',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  plusText: {
    fontSize: 16,
    lineHeight: 18,
    color: '#F05236',
    fontWeight: '500',
  },
  addCardTextGroup: {
    flex: 1,
  },
  addCardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F05236',
  },
  addCardSubtitle: {
    fontSize: 11.5,
    color: '#777777',
    marginTop: 2,
  },
  moreList: {
    gap: 10,
  },
  moreCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 15,
    borderWidth: 1,
    borderColor: '#F3EAE4',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  moreCardSelected: {
    borderColor: '#F05236',
    backgroundColor: '#FFF9F6',
  },
  moreLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  optionIconBox: {
    width: 24,
    height: 18,
    borderRadius: 4,
    borderWidth: 1.4,
    borderColor: '#3A3A3A',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  rupeeGlyph: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#3A3A3A',
  },
  walletInner: {
    width: 6,
    height: 4,
    borderRadius: 1.5,
    backgroundColor: '#3A3A3A',
    alignSelf: 'flex-end',
    marginRight: 3,
  },
  cardStripe: {
    width: '100%',
    height: 3,
    backgroundColor: '#3A3A3A',
    marginTop: -4,
  },
  moreTextGroup: {
    flex: 1,
  },
  moreTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1F1F1F',
  },
  moreTitleSelected: {
    color: '#F05236',
    fontWeight: '600',
  },
  moreSubtitle: {
    fontSize: 11.5,
    color: '#777777',
    marginTop: 2,
  },
  chevronRight: {
    width: 8,
    height: 8,
    borderTopWidth: 1.6,
    borderRightWidth: 1.6,
    borderColor: '#555555',
    transform: [{ rotate: '45deg' }],
    marginLeft: 10,
    marginRight: 2,
  },
  pressed: {
    opacity: 0.8,
  },
});
