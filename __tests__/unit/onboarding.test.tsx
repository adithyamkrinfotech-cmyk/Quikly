import React from 'react';
import ReactTestRenderer, { act, ReactTestInstance } from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import App from '../../App';

const initialMetrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 24, left: 0, right: 0, bottom: 16 },
};

function extractText(node: ReactTestInstance | string): string {
  if (typeof node === 'string') {
    return node;
  }
  const children = node.props?.children;
  if (typeof children === 'string') {
    return children;
  }
  if (Array.isArray(children)) {
    return children.map(child => extractText(child)).join('');
  }
  return '';
}

function getAllText(root: ReactTestInstance): string {
  return root
    .findAllByType('Text' as React.ElementType)
    .map(extractText)
    .join(' ');
}

function findTouchableByLabel(
  root: ReactTestInstance,
  label: string,
): ReactTestInstance {
  return root.find(
    (node: ReactTestInstance) =>
      node.props?.accessibilityLabel === label &&
      typeof node.props?.onPress === 'function',
  );
}

describe('Qwikly Splash & Onboarding flow', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('navigates Splash -> Onboarding 1 -> Onboarding 2 -> Get Started -> Login', async () => {
    let renderer!: ReactTestRenderer.ReactTestRenderer;
    await act(async () => {
      renderer = ReactTestRenderer.create(
        <SafeAreaProvider initialMetrics={initialMetrics}>
          <App />
        </SafeAreaProvider>,
      );
    });

    // Screen 1: Splash
    let text = getAllText(renderer.root);
    expect(text).toContain('Qwikly');
    expect(text).toContain('Good Food. On Time.');

    // Auto-navigate after 2 seconds
    await act(async () => {
      jest.advanceTimersByTime(2000);
    });

    // Screen 2: Onboarding 1
    text = getAllText(renderer.root);
    expect(text).toContain('Track your');
    expect(text).toContain('real');
    expect(text).toContain('time');
    expect(text).toContain(
      'Know exactly where your food is,\nfrom kitchen to your doorstep.',
    );

    // Tap Next -> Onboarding 2
    const nextBtn1 = findTouchableByLabel(
      renderer.root,
      'Next onboarding screen',
    );
    await act(async () => {
      nextBtn1.props.onPress();
    });

    text = getAllText(renderer.root);
    expect(text).toContain('Delicious');
    expect(text).toContain('at your');
    expect(text).toContain('finger tip');

    // Tap Next -> Get Started (Screen 4)
    const nextBtn2 = findTouchableByLabel(
      renderer.root,
      'Next onboarding screen',
    );
    await act(async () => {
      nextBtn2.props.onPress();
    });

    text = getAllText(renderer.root);
    expect(text).toContain('Good food');
    expect(text).toContain('together');
    expect(text).toContain('Get Started');
    expect(text).toContain('Sign Up');

    // Tap Get Started -> Login
    const getStartedBtn = findTouchableByLabel(renderer.root, 'Get Started');
    await act(async () => {
      getStartedBtn.props.onPress();
    });

    text = getAllText(renderer.root);
    expect(text).toContain('Welcome!');

    await act(async () => {
      renderer.unmount();
    });
  }, 15000);

  test('Skip jumps to Get Started and Sign Up navigates to Register', async () => {
    let renderer!: ReactTestRenderer.ReactTestRenderer;
    await act(async () => {
      renderer = ReactTestRenderer.create(
        <SafeAreaProvider initialMetrics={initialMetrics}>
          <App />
        </SafeAreaProvider>,
      );
    });

    await act(async () => {
      jest.advanceTimersByTime(2000);
    });

    const skipBtn = findTouchableByLabel(renderer.root, 'Skip onboarding');
    await act(async () => {
      skipBtn.props.onPress();
    });

    let text = getAllText(renderer.root);
    expect(text).toContain('Get Started');
    expect(text).toContain('Sign Up');

    const signUpBtn = findTouchableByLabel(renderer.root, 'Sign Up');
    await act(async () => {
      signUpBtn.props.onPress();
    });

    text = getAllText(renderer.root);
    expect(text).toContain('Create Account');

    await act(async () => {
      renderer.unmount();
    });
  }, 15000);
});
