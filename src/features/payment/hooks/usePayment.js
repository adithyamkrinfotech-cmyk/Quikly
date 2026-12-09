import { useEffect, useState } from 'react';

const INITIAL_CARDS = [
  {
    id: 'card-1',
    bankName: 'JP Morgan Chase',
    maskedNumber: '**** 1234',
    brand: 'chase',
  },
  {
    id: 'card-2',
    bankName: 'American Express',
    maskedNumber: '**** 8712',
    brand: 'amex',
  },
];

export const MORE_PAYMENT_OPTIONS = [
  {
    id: 'pay-later',
    title: 'Pay Later',
    subtitle: '',
    iconType: 'pay-later',
  },
  {
    id: 'wallets',
    title: 'Wallets',
    subtitle: 'Apple Pay, Amazon Pay & more',
    iconType: 'wallets',
  },
  {
    id: 'sodexo',
    title: 'Sodexo Cards',
    subtitle: '',
    iconType: 'sodexo',
  },
];

// Isolated temporary payment state until shared payment store/API is wired.
let paymentState = {
  walletBalance: 40,
  useWallet: false,
  cards: INITIAL_CARDS,
  selectedCardId: null,
  selectedOtherId: null,
};

const listeners = new Set();

function notifyListeners() {
  listeners.forEach(listener => listener({ ...paymentState }));
}

export function usePayment(orderAmount = 0) {
  const [state, setState] = useState(paymentState);

  useEffect(() => {
    const handler = nextState => setState(nextState);
    listeners.add(handler);
    return () => {
      listeners.delete(handler);
    };
  }, []);

  const numericOrderAmount = Math.max(0, Number(orderAmount || 0));
  const walletDeduction = state.useWallet
    ? Math.min(state.walletBalance, numericOrderAmount)
    : 0;
  const payableAmount = Math.max(0, numericOrderAmount - walletDeduction);

  const toggleWallet = nextValue => {
    paymentState = {
      ...paymentState,
      useWallet:
        typeof nextValue === 'boolean' ? nextValue : !paymentState.useWallet,
    };
    notifyListeners();
  };

  const selectCard = cardId => {
    paymentState = {
      ...paymentState,
      selectedCardId: cardId,
      selectedOtherId: null,
    };
    notifyListeners();
  };

  const selectOtherOption = optionId => {
    paymentState = {
      ...paymentState,
      selectedCardId: null,
      selectedOtherId: optionId,
    };
    notifyListeners();
  };

  const addCard = ({ bankName, last4 }) => {
    const cleanLast4 =
      String(last4 || '')
        .replace(/\D/g, '')
        .slice(-4) || '0000';
    const newCard = {
      id: `card-${Date.now()}`,
      bankName: bankName?.trim() || 'Bank Card',
      maskedNumber: `**** ${cleanLast4}`,
      brand: 'card',
    };

    paymentState = {
      ...paymentState,
      cards: [...paymentState.cards, newCard],
      selectedCardId: newCard.id,
      selectedOtherId: null,
    };
    notifyListeners();
    return newCard;
  };

  return {
    walletBalance: state.walletBalance,
    useWallet: state.useWallet,
    walletDeduction,
    payableAmount,
    cards: state.cards,
    selectedCardId: state.selectedCardId,
    selectedOtherId: state.selectedOtherId,
    moreOptions: MORE_PAYMENT_OPTIONS,
    toggleWallet,
    selectCard,
    selectOtherOption,
    addCard,
  };
}
