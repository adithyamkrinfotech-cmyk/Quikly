import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AddressFormScreen from './app/(location)/address-form';
import CartScreen from './app/cart/index';
import SelectAddressScreen from './app/cart/select-address';
import SelectCouponsScreen from './app/cart/select-coupons';
import AddCardScreen from './app/payment/add-card';
import PaymentGatewayScreen from './app/payment/gateway';
import PaymentOptionsScreen from './app/payment/options';
import PaymentResultScreen from './app/payment/result';
import ProfileScreen from './app/profile/index';
import AccessibilityScreen from './app/profile/accessibility';
import WalletScreen from './app/profile/wallet';
import RewardsScreen from './app/profile/rewards';
import LoyaltyScreen from './app/profile/loyalty';
import SavedAddressesScreen from './app/profile/saved-addresses';
import NotificationSettingsScreen from './app/profile/notification-settings';
import PrivacySecurityScreen from './app/profile/privacy-security';

const Stack = createNativeStackNavigator();

function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Cart"
          screenOptions={{
            headerShown: false,
            animation: 'slide_from_right',
          }}
        >
          <Stack.Screen name="Cart" component={CartScreen} />
          <Stack.Screen name="SelectAddress" component={SelectAddressScreen} />
          <Stack.Screen name="AddressForm" component={AddressFormScreen} />
          <Stack.Screen name="SelectCoupons" component={SelectCouponsScreen} />
          <Stack.Screen name="PaymentOptions" component={PaymentOptionsScreen} />
          <Stack.Screen name="AddCard" component={AddCardScreen} />
          <Stack.Screen name="PaymentGateway" component={PaymentGatewayScreen} />
          <Stack.Screen name="PaymentResult" component={PaymentResultScreen} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
          <Stack.Screen
            name="Accessibility"
            component={AccessibilityScreen}
          />
          <Stack.Screen name="Wallet" component={WalletScreen} />
          <Stack.Screen name="Rewards" component={RewardsScreen} />
          <Stack.Screen name="Loyalty" component={LoyaltyScreen} />
          <Stack.Screen
            name="SavedAddresses"
            component={SavedAddressesScreen}
          />
          <Stack.Screen
            name="NotificationSettings"
            component={NotificationSettingsScreen}
          />
          <Stack.Screen
            name="PrivacySecurity"
            component={PrivacySecurityScreen}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
