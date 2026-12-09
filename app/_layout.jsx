
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';

import { ROUTES } from '../src/constants/routes';
import { CartProvider } from '../src/store/cartStore';
import { LocationProvider } from '../src/store/locationStore';

// Splash and authentication
import SplashScreen from './index';
import OnboardingScreen from './(onboarding)/index';
import LoginScreen from './(auth)/login';
import VerifyOtpScreen from './(auth)/verify-otp';
import SignUpScreen from './(auth)/register';
import PhoneVerificationScreen from './(auth)/register-otp';

// Main screens
import HomeScreen from './(tabs)/home';
import SearchScreen from './(tabs)/search';
import OffersScreen from './(tabs)/offers';
import FavouritesScreen from './(tabs)/favourites';

// Location screens
import SelectLocationScreen from './(location)/select-location';
import AddressFormScreen from './(location)/address-form';

// Restaurant
import RestaurantScreen from './restaurant/[id]';

// Cart screens
import CartScreen from './cart/index';
import SelectAddressScreen from './cart/select-address';
import SelectCouponsScreen from './cart/select-coupons';

// Payment screens
import PaymentOptionsScreen from './payment/options';
import AddCardScreen from './payment/add-card';
import PaymentGatewayScreen from './payment/gateway';
import PaymentResultScreen from './payment/result';

// Profile screens
import ProfileScreen from './profile/index';
import AccessibilityScreen from './profile/accessibility';
import LoyaltyScreen from './profile/loyalty';
import NotificationSettingsScreen from './profile/notification-settings';
import PrivacySecurityScreen from './profile/privacy-security';
import RewardsScreen from './profile/rewards';
import SavedAddressesScreen from './profile/saved-addresses';
import WalletScreen from './profile/wallet';
import ReferralScreen from './profile/referral';

// Order screens
import OrderDetailsScreen from './orders/[id]';
import TrackOrderScreen from './orders/[id]/track';

const Stack = createNativeStackNavigator();

export default function RootLayout({ initialRouteName = ROUTES.SPLASH }) {
  return (
    <LocationProvider>
      <CartProvider>
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName={initialRouteName}
            screenOptions={{
              headerShown: false,
              animation: 'fade',
            }}
          >
            {/* Splash and authentication */}
            <Stack.Screen name={ROUTES.SPLASH} component={SplashScreen} />
            <Stack.Screen
              name={ROUTES.ONBOARDING}
              component={OnboardingScreen}
            />
            <Stack.Screen name={ROUTES.LOGIN} component={LoginScreen} />
            <Stack.Screen
              name={ROUTES.VERIFY_OTP}
              component={VerifyOtpScreen}
            />
            <Stack.Screen name={ROUTES.REGISTER} component={SignUpScreen} />
            <Stack.Screen
              name={ROUTES.REGISTER_OTP}
              component={PhoneVerificationScreen}
            />

            {/* Main screens */}
            <Stack.Screen name={ROUTES.HOME} component={HomeScreen} />
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name={ROUTES.SEARCH} component={SearchScreen} />
            <Stack.Screen name="Search" component={SearchScreen} />
            <Stack.Screen name={ROUTES.OFFERS} component={OffersScreen} />
            <Stack.Screen
              name={ROUTES.FAVOURITES}
              component={FavouritesScreen}
            />
            <Stack.Screen name="Favourites" component={FavouritesScreen} />

            {/* Restaurant */}
            <Stack.Screen
              name={ROUTES.RESTAURANT}
              component={RestaurantScreen}
              options={{ animation: 'slide_from_right' }}
            />
            <Stack.Screen
              name="Restaurant"
              component={RestaurantScreen}
              options={{ animation: 'slide_from_right' }}
            />

            {/* Location */}
            <Stack.Screen
              name={ROUTES.SELECT_LOCATION}
              component={SelectLocationScreen}
              options={{ animation: 'slide_from_right' }}
            />
            <Stack.Screen
              name={ROUTES.ENTER_LOCATION}
              component={SelectLocationScreen}
              options={{ animation: 'slide_from_right' }}
            />
            <Stack.Screen
              name={ROUTES.ADDRESS_FORM}
              component={AddressFormScreen}
              options={{ animation: 'slide_from_right' }}
            />
            <Stack.Screen
              name="AddressForm"
              component={AddressFormScreen}
              options={{ animation: 'slide_from_right' }}
            />

            {/* Cart */}
            <Stack.Screen
              name="Cart"
              component={CartScreen}
              options={{ animation: 'slide_from_right' }}
            />
            <Stack.Screen
              name="SelectAddress"
              component={SelectAddressScreen}
              options={{ animation: 'slide_from_right' }}
            />
            <Stack.Screen
              name="SelectCoupons"
              component={SelectCouponsScreen}
              options={{ animation: 'slide_from_right' }}
            />

            {/* Payment */}
            <Stack.Screen
              name="PaymentOptions"
              component={PaymentOptionsScreen}
              options={{ animation: 'slide_from_right' }}
            />
            <Stack.Screen
              name="AddCard"
              component={AddCardScreen}
              options={{ animation: 'slide_from_right' }}
            />
            <Stack.Screen
              name="PaymentGateway"
              component={PaymentGatewayScreen}
              options={{ animation: 'fade' }}
            />
            <Stack.Screen
              name="PaymentResult"
              component={PaymentResultScreen}
              options={{ animation: 'fade' }}
            />

            {/* Profile */}
            <Stack.Screen name="Profile" component={ProfileScreen} />
            <Stack.Screen
              name="Accessibility"
              component={AccessibilityScreen}
            />
            <Stack.Screen name="Loyalty" component={LoyaltyScreen} />
            <Stack.Screen
              name="NotificationSettings"
              component={NotificationSettingsScreen}
            />
            <Stack.Screen
              name="PrivacySecurity"
              component={PrivacySecurityScreen}
            />
            <Stack.Screen name="Rewards" component={RewardsScreen} />
            <Stack.Screen
              name="SavedAddresses"
              component={SavedAddressesScreen}
            />
            <Stack.Screen name="Wallet" component={WalletScreen} />
            <Stack.Screen name="Referral" component={ReferralScreen} />

            {/* Orders */}
            <Stack.Screen
              name="OrderDetails"
              component={OrderDetailsScreen}
              options={{ animation: 'slide_from_right' }}
            />
            <Stack.Screen
              name="TrackOrder"
              component={TrackOrderScreen}
              options={{ animation: 'slide_from_right' }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </CartProvider>
    </LocationProvider>
  );
}
