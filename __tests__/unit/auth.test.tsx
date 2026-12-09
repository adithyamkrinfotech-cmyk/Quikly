import React from 'react';
import { Keyboard } from 'react-native';
import ReactTestRenderer, { act, ReactTestInstance } from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import RootLayout from '../../app/_layout';
import { ClocheLogo } from '../../src/components/ui/Badge';
import { ROUTES } from '../../src/constants/routes';

const initialMetrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 24, left: 0, right: 0, bottom: 16 },
};

function extractText(
  node: ReactTestInstance | string | null | undefined | boolean,
): string {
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

describe('Qwikly Authentication UI States (React Navigation Native Stack)', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('renders Login Empty, Valid, Invalid Email, and transitions to Verify OTP Empty & Filled', async () => {
    let renderer!: ReactTestRenderer.ReactTestRenderer;
    await act(async () => {
      renderer = ReactTestRenderer.create(
        <SafeAreaProvider initialMetrics={initialMetrics}>
          <RootLayout initialRouteName={ROUTES.LOGIN} />
        </SafeAreaProvider>,
      );
    });

    // State 1: Login – Empty (real Home Screen visible behind sheet, no isolated '+' shown)
    let text = getAllText(renderer.root);
    expect(text).toContain('Enter Location');
    expect(text).toContain('Answer To All\nYour Cravings');
    expect(text).toContain('Welcome!');
    expect(text).toContain('Login and start exploring restaurants');
    expect(text).toContain('Register Now');
    expect(text).not.toContain('+91');

    const continueBtnEmpty = findByLabel(renderer.root, 'Continue');
    expect(continueBtnEmpty.props.disabled).toBe(true);

    // State 2 (Phone): Entering digits shows info banner + enables Continue
    await act(async () => {
      findByLabel(
        renderer.root,
        'Email ID / Phone Number',
      ).props.onChangeText('9876543210');
    });
    text = getAllText(renderer.root);
    expect(text).toContain('Enter registered Email ID / Phone Number');
    expect(findByLabel(renderer.root, 'Continue').props.disabled).toBe(false);

    // Navigating with phone shows +91 9876543210 & Edit Phone Number on Verify OTP
    await act(async () => {
      await findByLabel(renderer.root, 'Continue').props.onPress();
    });
    text = getAllText(renderer.root);
    expect(text).toContain('+91 9876543210');
    expect(text).toContain('Edit Phone Number');

    await act(async () => {
      findByLabel(renderer.root, 'Edit Phone Number').props.onPress();
    });

    // State 3 (Unrecognized Phone): shows Phone Number error + Register link
    await act(async () => {
      findByLabel(
        renderer.root,
        'Email ID / Phone Number',
      ).props.onChangeText('8943705339');
    });
    await act(async () => {
      await findByLabel(renderer.root, 'Continue').props.onPress();
    });
    text = getAllText(renderer.root);
    expect(text).toContain('Phone Number is not recognised.');
    expect(text).toContain('Click here to Register Now');

    // State 3: Login – Unrecognized Email
    await act(async () => {
      findByLabel(
        renderer.root,
        'Email ID / Phone Number',
      ).props.onChangeText('ayush@gmail.com');
    });

    await act(async () => {
      await findByLabel(renderer.root, 'Continue').props.onPress();
    });

    text = getAllText(renderer.root);
    expect(text).toContain('Email ID is not recognised.');
    expect(text).toContain('Click here to Register Now');

    // State 2: Login – Valid Email
    await act(async () => {
      findByLabel(
        renderer.root,
        'Email ID / Phone Number',
      ).props.onChangeText('saralpv@gmail.com');
    });

    const continueBtnValid = findByLabel(renderer.root, 'Continue');
    expect(continueBtnValid.props.disabled).toBe(false);

    await act(async () => {
      await continueBtnValid.props.onPress();
    });

    // State 4: Verify OTP – Empty
    text = getAllText(renderer.root);
    expect(text).toContain('Verify OTP');
    expect(text).toContain('We have sent an OTP to the verified email ID');
    expect(text).toContain('saralpv@gmail.com');
    expect(text).toContain('Edit Email ID');
    expect(text).toContain('Resend in 01:00');
    expect(text).toContain('(4 Requests Remaining)');
    expect(findByLabel(renderer.root, 'Login').props.disabled).toBe(true);

    // State 5: Verify OTP – Filled + Resend timer expiry & request limit decrement
    await act(async () => {
      findByLabel(renderer.root, 'OTP digit 1').props.onChangeText('5');
    });
    await act(async () => {
      findByLabel(renderer.root, 'OTP digit 2').props.onChangeText('5');
    });
    await act(async () => {
      findByLabel(renderer.root, 'OTP digit 3').props.onChangeText('5');
    });
    await act(async () => {
      findByLabel(renderer.root, 'OTP digit 4').props.onChangeText('5');
    });

    expect(findByLabel(renderer.root, 'Login').props.disabled).toBe(false);

    // Backspace on empty/filled digit handling
    await act(async () => {
      findByLabel(renderer.root, 'OTP digit 4').props.onKeyPress({
        nativeEvent: { key: 'Backspace' },
      });
    });
    expect(findByLabel(renderer.root, 'Login').props.disabled).toBe(true);

    // Refill digit 4
    await act(async () => {
      findByLabel(renderer.root, 'OTP digit 4').props.onChangeText('5');
    });
    expect(findByLabel(renderer.root, 'Login').props.disabled).toBe(false);

    // Advance countdown 60s -> Resend becomes active
    await act(async () => {
      jest.advanceTimersByTime(60000);
    });

    text = getAllText(renderer.root);
    expect(text).toContain('Resend');

    await act(async () => {
      await findByLabel(renderer.root, 'Resend OTP').props.onPress();
    });

    text = getAllText(renderer.root);
    expect(text).toContain('(3 Requests Remaining)');
    expect(text).toContain('Resend in 01:00');

    // Re-enter OTP via multi-digit paste and login -> navigates to Home
    await act(async () => {
      findByLabel(renderer.root, 'OTP digit 1').props.onChangeText('5555');
    });
    await act(async () => {
      await findByLabel(renderer.root, 'Login').props.onPress();
    });

    text = getAllText(renderer.root);
    expect(text).toContain('Answer To All\nYour Cravings');
    expect(text).not.toContain('Verify OTP');
    expect(text).not.toContain('Welcome!');

    await act(async () => {
      renderer.unmount();
    });
  }, 15000);

  test('Sign Up 6-state flow: Empty -> Entered -> Already Registered -> OTP Empty/Filled -> Verified -> Create Account', async () => {
    let renderer!: ReactTestRenderer.ReactTestRenderer;
    await act(async () => {
      renderer = ReactTestRenderer.create(
        <SafeAreaProvider initialMetrics={initialMetrics}>
          <RootLayout initialRouteName={ROUTES.LOGIN} />
        </SafeAreaProvider>,
      );
    });

    // Navigate Login -> Register Now -> Sign Up
    await act(async () => {
      findByLabel(renderer.root, 'Register Now').props.onPress();
    });

    // State 1: Sign Up – Empty
    let text = getAllText(renderer.root);
    expect(text).toContain('Almost Done');
    expect(text).toContain("Let's start off by creating an account for you.");
    expect(findByLabel(renderer.root, 'Create Account').props.disabled).toBe(true);

    // State 2: Sign Up – Details Entered
    await act(async () => {
      findByLabel(renderer.root, 'First Name').props.onChangeText('Saral');
      findByLabel(renderer.root, 'Last Name').props.onChangeText('P V');
      findByLabel(renderer.root, 'Phone Number').props.onChangeText('9876543210');
    });
    expect(findByLabel(renderer.root, 'Create Account').props.disabled).toBe(true);

    // State 3: Phone Already Registered (9876543210 is seeded as registered)
    await act(async () => {
      await findByLabel(renderer.root, 'Verify phone number').props.onPress();
    });
    text = getAllText(renderer.root);
    expect(text).toContain('Phone number already registered');
    expect(findByLabel(renderer.root, 'First Name').props.value).toBe('Saral');
    expect(findByLabel(renderer.root, 'Last Name').props.value).toBe('P V');
    expect(findByLabel(renderer.root, 'Create Account').props.disabled).toBe(true);

    // Enter available phone number 8943705339 and tap Verify
    await act(async () => {
      findByLabel(renderer.root, 'Phone Number').props.onChangeText('8943705339');
    });
    await act(async () => {
      await findByLabel(renderer.root, 'Verify phone number').props.onPress();
    });

    // State 4: Phone Verification OTP – Empty
    text = getAllText(renderer.root);
    expect(text).toContain('Verify OTP');
    expect(text).toContain('We have sent an OTP to the phone number');
    expect(text).toContain('+91 8943705339');
    expect(text).toContain('Edit Phone Number');
    expect(text).toContain('Resend in 01:00');
    expect(text).toContain('(4 Requests Remaining)');
    expect(
      findByLabel(renderer.root, 'Verify Phone Number').props.disabled,
    ).toBe(true);

    // State 5: Resend expiry & Filled OTP
    await act(async () => {
      jest.advanceTimersByTime(60000);
    });
    await act(async () => {
      await findByLabel(renderer.root, 'Resend OTP').props.onPress();
    });
    expect(getAllText(renderer.root)).toContain('(3 Requests Remaining)');

    await act(async () => {
      findByLabel(renderer.root, 'OTP digit 1').props.onChangeText('5555');
    });
    expect(
      findByLabel(renderer.root, 'Verify Phone Number').props.disabled,
    ).toBe(false);

    await act(async () => {
      await findByLabel(renderer.root, 'Verify Phone Number').props.onPress();
    });

    // State 6: Sign Up – Phone Verified
    expect(findByLabel(renderer.root, 'First Name').props.value).toBe('Saral');
    expect(findByLabel(renderer.root, 'Last Name').props.value).toBe('P V');
    expect(findByLabel(renderer.root, 'Phone verified')).toBeTruthy();
    expect(findByLabel(renderer.root, 'Create Account').props.disabled).toBe(true);

    // Accept Terms and tap Create Account -> Home
    await act(async () => {
      findByLabel(
        renderer.root,
        'Accept Terms of Use and Privacy Policy',
      ).props.onPress();
    });
    expect(findByLabel(renderer.root, 'Create Account').props.disabled).toBe(false);

    await act(async () => {
      await findByLabel(renderer.root, 'Create Account').props.onPress();
    });

    text = getAllText(renderer.root);
    expect(text).toContain('Answer To All\nYour Cravings');
    expect(text).not.toContain('Almost Done');

    await act(async () => {
      renderer.unmount();
    });
  }, 15000);

  test('Keyboard avoids Login and Sign Up sheets without clipping inputs', async () => {
    const listeners: Record<string, Array<(payload: any) => void>> = {};
    const addListenerSpy = jest
      .spyOn(Keyboard, 'addListener')
      .mockImplementation((eventName, handler) => {
        if (!listeners[eventName]) {
          listeners[eventName] = [];
        }
        listeners[eventName].push(handler as (payload: any) => void);
        return { remove: jest.fn() } as any;
      });

    let renderer!: ReactTestRenderer.ReactTestRenderer;

    await act(async () => {
      renderer = ReactTestRenderer.create(
        <SafeAreaProvider initialMetrics={initialMetrics}>
          <RootLayout initialRouteName={ROUTES.REGISTER} />
        </SafeAreaProvider>,
      );
    });

    expect(renderer.root.findByType(ClocheLogo).props.size).toBe(136);

    await act(async () => {
      (listeners.keyboardDidShow || listeners.keyboardWillShow || []).forEach(
        handler =>
          handler({
            endCoordinates: {
              screenY: 500,
              height: 344,
              width: 390,
              screenX: 0,
            },
          }),
      );
    });
    expect(renderer.root.findByType(ClocheLogo).props.size).toBe(92);

    await act(async () => {
      (listeners.keyboardDidHide || listeners.keyboardWillHide || []).forEach(
        handler => handler({}),
      );
    });
    expect(renderer.root.findByType(ClocheLogo).props.size).toBe(136);

    addListenerSpy.mockRestore();

    await act(async () => {
      renderer.unmount();
    });
  });
});
