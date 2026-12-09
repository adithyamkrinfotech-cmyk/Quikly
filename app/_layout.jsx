import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { ROUTES } from '../src/constants/routes';
import { CartProvider } from '../src/store/cartStore';
import { LocationProvider } from '../src/store/locationStore';
import SplashScreen from './index';
import OnboardingScreen from './(onboarding)/index';
import LoginScreen from './(auth)/login';
import VerifyOtpScreen from './(auth)/verify-otp';
import SignUpScreen from './(auth)/register';
import PhoneVerificationScreen from './(auth)/register-otp';
import HomeScreen from './(tabs)/home';
import SearchScreen from './(tabs)/search';
import OffersScreen from './(tabs)/offers';
import FavouritesScreen from './(tabs)/favourites';
import SelectLocationScreen from './(location)/select-location';
import AddressFormScreen from './(location)/address-form';
import RestaurantScreen from './restaurant/[id]';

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
            <Stack.Screen name={ROUTES.HOME} component={HomeScreen} />
            <Stack.Screen name={ROUTES.SEARCH} component={SearchScreen} />
            <Stack.Screen name={ROUTES.OFFERS} component={OffersScreen} />
            <Stack.Screen
              name={ROUTES.FAVOURITES}
              component={FavouritesScreen}
            />
            <Stack.Screen
              name={ROUTES.RESTAURANT}
              component={RestaurantScreen}
              options={{ animation: 'slide_from_right' }}
            />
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
          </Stack.Navigator>
        </NavigationContainer>
      </CartProvider>
    </LocationProvider>
  );
}
