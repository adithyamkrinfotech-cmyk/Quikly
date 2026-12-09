import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import ReactTestRenderer, { act, ReactTestInstance } from 'react-test-renderer';
import { Alert, NativeModules, PermissionsAndroid, Platform } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ROUTES } from '../../src/constants/routes';
import { LocationProvider } from '../../src/store/locationStore';
import HomeScreen from '../../app/(tabs)/home';
import SearchScreen from '../../app/(tabs)/search';
import SelectLocationScreen from '../../app/(location)/select-location';
import AddressFormScreen from '../../app/(location)/address-form';

const Stack = createNativeStackNavigator();

const initialMetrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 24, left: 0, right: 0, bottom: 16 },
};

function TestApp() {
  return (
    <SafeAreaProvider initialMetrics={initialMetrics}>
      <LocationProvider>
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName={ROUTES.HOME}
            screenOptions={{ headerShown: false }}
          >
            <Stack.Screen name={ROUTES.HOME} component={HomeScreen} />
            <Stack.Screen name={ROUTES.SEARCH} component={SearchScreen} />
            <Stack.Screen
              name={ROUTES.SELECT_LOCATION}
              component={SelectLocationScreen}
            />
            <Stack.Screen
              name={ROUTES.ADDRESS_FORM}
              component={AddressFormScreen}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </LocationProvider>
    </SafeAreaProvider>
  );
}

function extractText(node: ReactTestInstance | string | null | undefined | boolean): string {
  if (node == null || typeof node === 'boolean') {
    return '';
  }
  if (typeof node === 'string' || typeof node === 'number') {
    return String(node);
  }
  const children = node.props?.children;
  if (typeof children === 'string' || typeof children === 'number') {
    return String(children);
  }
  if (Array.isArray(children)) {
    return children.map(child => extractText(child)).join('');
  }
  if (children && typeof children === 'object') {
    return extractText(children);
  }
  return '';
}

function getAllText(root: ReactTestInstance): string {
  return root
    .findAllByType('Text' as React.ElementType)
    .map(extractText)
    .join(' ');
}

function findByLabel(
  root: ReactTestInstance,
  label: string,
): ReactTestInstance {
  return root.find(
    (node: ReactTestInstance) => node.props?.accessibilityLabel === label,
  );
}

describe('Qwikly Location Selection & Add Address flow', () => {
  const originalPlatformOs = Platform.OS;

  afterEach(() => {
    jest.restoreAllMocks();
    Platform.OS = originalPlatformOs;
    delete NativeModules.QwicklyLocation;
  });

  test('opens Select Delivery Location sheet, validates pincode, and updates Home location', async () => {
    let renderer!: ReactTestRenderer.ReactTestRenderer;
    await act(async () => {
      renderer = ReactTestRenderer.create(<TestApp />);
    });

    expect(getAllText(renderer.root)).toContain('Enter Location');
    expect(getAllText(renderer.root)).toContain('Select Delivery Location');
    expect(getAllText(renderer.root)).toContain('Answer To All\nYour Cravings');

    // Open location bottom sheet
    await act(async () => {
      findByLabel(renderer.root, 'Select delivery location').props.onPress();
    });

    expect(getAllText(renderer.root)).toContain('Select Delivery Location');

    // Invalid pincode shows validation error
    const pincodeInput = findByLabel(renderer.root, 'Enter Pincode');
    await act(async () => {
      pincodeInput.props.onChangeText('400');
    });
    await act(async () => {
      findByLabel(renderer.root, 'Check Pincode').props.onPress();
    });
    expect(getAllText(renderer.root)).toContain(
      'Enter a valid 6-digit numeric pincode.',
    );

    // Valid 6-digit pincode updates Home Screen location
    await act(async () => {
      findByLabel(renderer.root, 'Enter Pincode').props.onChangeText('560034');
    });
    await act(async () => {
      findByLabel(renderer.root, 'Check Pincode').props.onPress();
    });

    const textAfter = getAllText(renderer.root);
    expect(textAfter).toContain('Bengaluru');
    expect(textAfter).toContain('Koramangala 4th Block');

    await act(async () => {
      renderer.unmount();
    });
  }, 15000);

  test('requests native foreground location permission and updates Home when granted', async () => {
    Platform.OS = 'android';
    jest.spyOn(PermissionsAndroid, 'check').mockResolvedValue(false);
    jest
      .spyOn(PermissionsAndroid, 'request')
      .mockResolvedValue(PermissionsAndroid.RESULTS.GRANTED);
    NativeModules.QwicklyLocation = {
      getCurrentLocation: jest.fn().mockResolvedValue({
        latitude: 19.076,
        longitude: 72.8777,
        city: 'Mumbai',
        area: 'Bandra West',
        pincode: '400050',
      }),
    };

    let renderer!: ReactTestRenderer.ReactTestRenderer;
    await act(async () => {
      renderer = ReactTestRenderer.create(<TestApp />);
    });

    await act(async () => {
      findByLabel(renderer.root, 'Select delivery location').props.onPress();
    });

    await act(async () => {
      await findByLabel(
        renderer.root,
        'Use my current location',
      ).props.onPress();
    });

    const text = getAllText(renderer.root);
    expect(text).toContain('Mumbai');
    expect(text).toContain('Bandra West');

    await act(async () => {
      renderer.unmount();
    });
  }, 15000);

  test('handles permanently denied location permission by offering Settings', async () => {
    Platform.OS = 'android';
    jest.spyOn(PermissionsAndroid, 'check').mockResolvedValue(false);
    jest
      .spyOn(PermissionsAndroid, 'request')
      .mockResolvedValue(PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN);
    const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation(() => {});

    let renderer!: ReactTestRenderer.ReactTestRenderer;
    await act(async () => {
      renderer = ReactTestRenderer.create(<TestApp />);
    });

    await act(async () => {
      findByLabel(renderer.root, 'Select delivery location').props.onPress();
    });
    await act(async () => {
      await findByLabel(
        renderer.root,
        'Use my current location',
      ).props.onPress();
    });

    expect(alertSpy).toHaveBeenCalledWith(
      'Location Permission Required',
      expect.stringContaining('permanently denied'),
      expect.any(Array),
    );

    await act(async () => {
      renderer.unmount();
    });
  }, 15000);

  test('navigates Search Location -> Add New Address, validates fields, saves, and returns', async () => {
    let renderer!: ReactTestRenderer.ReactTestRenderer;
    await act(async () => {
      renderer = ReactTestRenderer.create(<TestApp />);
    });

    // Open sheet -> Search Location
    await act(async () => {
      findByLabel(renderer.root, 'Select delivery location').props.onPress();
    });
    await act(async () => {
      findByLabel(renderer.root, 'Search Location').props.onPress();
    });

    expect(getAllText(renderer.root)).toContain('Search Delivery Location');

    // Navigate to Add New Address
    await act(async () => {
      findByLabel(renderer.root, 'Add New Address').props.onPress();
    });

    expect(getAllText(renderer.root)).toContain('Add New Address');

    // Validate required fields on empty submit
    await act(async () => {
      await findByLabel(renderer.root, 'Save Address').props.onPress();
    });

    let text = getAllText(renderer.root);
    expect(text).toContain('House Number / Tower / Block is required.');
    expect(text).toContain('Building, Street, or Area is required.');
    expect(text).toContain('Locality / Town is required.');

    // Fill address form and select Office
    await act(async () => {
      findByLabel(renderer.root, 'House Number/Tower/Block').props.onChangeText(
        'Tower 4D',
      );
      findByLabel(
        renderer.root,
        'Address (Building, Street, Area)',
      ).props.onChangeText('Equinox Business Park');
      findByLabel(renderer.root, 'Locality/Town').props.onChangeText('TCS');
      findByLabel(renderer.root, 'City/District').props.onChangeText('Mumbai');
      findByLabel(renderer.root, 'Office').props.onPress();
    });

    await act(async () => {
      await findByLabel(renderer.root, 'Save Address').props.onPress();
    });

    // Returned to Select Location with new saved address listed
    text = getAllText(renderer.root);
    expect(text).toContain('Search Delivery Location');
    expect(text).toContain('Office');
    expect(text).toContain('Tower 4D, Equinox Business Park, TCS, Mumbai');

    await act(async () => {
      renderer.unmount();
    });
  }, 15000);

  test('navigates Home -> Search and renders Default, Results (Pizza), No Results (Abc), and Back', async () => {
    jest.useFakeTimers();
    let renderer!: ReactTestRenderer.ReactTestRenderer;
    await act(async () => {
      renderer = ReactTestRenderer.create(<TestApp />);
    });

    // Navigate via Search tab
    await act(async () => {
      findByLabel(renderer.root, 'Search tab').props.onPress();
    });

    const getSearchText = () =>
      getAllText(renderer.root.findByType(SearchScreen));

    // State 1: Default Search
    let text = getSearchText();
    expect(text).toContain('Search');
    expect(text).toContain('Recent Searches');
    expect(text).toContain('Starbucks');
    expect(text).toContain('Popular Restaurants');
    expect(text).toContain('Third Wave');

    // State 2: Search Results ("Pizza")
    await act(async () => {
      findByLabel(
        renderer.root,
        'Search for restaurants near you',
      ).props.onChangeText('Pizza');
    });
    text = getSearchText();
    expect(text).toContain('Restaurants');
    expect(text).toContain('Pizza Bakery');
    expect(text).not.toContain('Recent Searches');
    expect(text).not.toContain('Third Wave');

    // State 3: No Search Results ("Abc")
    await act(async () => {
      findByLabel(
        renderer.root,
        'Search for restaurants near you',
      ).props.onChangeText('Abc');
    });
    text = getSearchText();
    expect(text).toContain("Sorry we couldn't find “Abc”");
    expect(text).toContain('Popular Searches');
    expect(text).toContain('Popular Restaurants');

    // Clicking a Popular Search chip populates input & shows results
    await act(async () => {
      findByLabel(renderer.root, 'Popular search Pizza Bakery').props.onPress();
    });
    text = getSearchText();
    expect(text).toContain('Restaurants');
    expect(text).toContain('Pizza Bakery');

    // Back button returns to Home
    await act(async () => {
      findByLabel(renderer.root, 'Go back').props.onPress();
    });
    expect(getAllText(renderer.root)).toContain('Answer To All\nYour Cravings');

    await act(async () => {
      jest.runOnlyPendingTimers();
      renderer.unmount();
    });
    jest.useRealTimers();
  }, 15000);
});
