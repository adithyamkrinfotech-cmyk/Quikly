import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';
import { shadows } from '../../theme/shadows';
import { radii, spacing } from '../../theme/spacing';
import { AppIcon, ClocheLogo } from './Badge';

/**
 * Reusable modal BottomSheet with dimmed backdrop, drag handle, title, and close button.
 */
export function BottomSheet({
  visible,
  onClose,
  title,
  children,
  containerStyle,
}) {
  const insets = useSafeAreaInsets();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior="padding"
        style={styles.modalRoot}
      >
        <Pressable
          style={styles.backdrop}
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Close bottom sheet backdrop"
        />

        <View
          style={[
            styles.sheet,
            shadows.panel,
            { paddingBottom: Math.max(insets.bottom, spacing.xl) },
            containerStyle,
          ]}
        >
          <View style={styles.handleWrap}>
            <View style={styles.dragHandle} />
          </View>

          <View style={styles.headerRow}>
            <Text style={styles.title}>{title}</Text>
            <Pressable
              onPress={onClose}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel="Close"
              style={styles.closeButton}
            >
              <AppIcon name="close" size={16} color={colors.textCharcoal} />
            </Pressable>
          </View>

          {children}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const AuthSheetScrollContext = createContext({
  notifyInputFocus: () => {},
});

/**
 * Allows nested auth inputs to request keeping the focused field visible above the keyboard.
 */
export function useAuthSheetScroll() {
  return useContext(AuthSheetScrollContext);
}

/**
 * Auth bottom-sheet layout:
 * displays the live Home screen behind a semi-transparent dark overlay,
 * with a bottom-anchored #FFF0E9 peach sheet and bright white inner card.
 */
export function AuthSheetContainer({ backdrop = null, children }) {
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const scrollViewRef = useRef(null);
  const scrollOffsetRef = useRef(0);
  const baseHeightRef = useRef(height);
  const [rootHeight, setRootHeight] = useState(height);
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  const isKeyboardOpen = keyboardHeight > 0;

  useEffect(() => {
    if (!isKeyboardOpen && rootHeight > 0) {
      baseHeightRef.current = rootHeight;
    }
  }, [isKeyboardOpen, rootHeight]);

  const scrollFocusedInputIntoView = useCallback(() => {
    const focusedInput = TextInput.State?.currentlyFocusedInput?.();
    const scrollNode = scrollViewRef.current;

    if (
      !focusedInput ||
      !scrollNode ||
      typeof focusedInput.measureInWindow !== 'function' ||
      typeof scrollNode.measureInWindow !== 'function'
    ) {
      return;
    }

    focusedInput.measureInWindow((_fx, fy, _fw, fh) => {
      scrollNode.measureInWindow((_sx, sy, _sw, sh) => {
        if (!Number.isFinite(fy) || !Number.isFinite(sy) || sh <= 0) {
          return;
        }

        const safeBottom = sy + sh - 128;
        const safeTop = sy + 16;
        const inputBottom = fy + fh;

        if (inputBottom > safeBottom) {
          const nextY = Math.max(
            0,
            scrollOffsetRef.current + (inputBottom - safeBottom),
          );
          scrollNode.scrollTo?.({ y: nextY, animated: true });
        } else if (fy < safeTop) {
          const nextY = Math.max(
            0,
            scrollOffsetRef.current - (safeTop - fy),
          );
          scrollNode.scrollTo?.({ y: nextY, animated: true });
        }
      });
    });
  }, []);

  useEffect(() => {
    let focusScrollTimer = null;
    const showEvent =
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent =
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const showSub = Keyboard.addListener(showEvent, event => {
      const nextHeight = event?.endCoordinates?.height || 0;
      setKeyboardHeight(nextHeight);
      if (focusScrollTimer) {
        clearTimeout(focusScrollTimer);
      }
      focusScrollTimer = setTimeout(() => {
        scrollFocusedInputIntoView();
      }, 90);
    });

    const hideSub = Keyboard.addListener(hideEvent, () => {
      if (focusScrollTimer) {
        clearTimeout(focusScrollTimer);
      }
      setKeyboardHeight(0);
      scrollViewRef.current?.scrollTo?.({ y: 0, animated: true });
    });

    return () => {
      if (focusScrollTimer) {
        clearTimeout(focusScrollTimer);
      }
      showSub.remove();
      hideSub.remove();
    };
  }, [scrollFocusedInputIntoView]);

  const notifyInputFocus = useCallback(() => {
    setTimeout(() => {
      scrollFocusedInputIntoView();
    }, 80);
  }, [scrollFocusedInputIntoView]);

  const scrollContextValue = useMemo(
    () => ({ notifyInputFocus }),
    [notifyInputFocus],
  );

  const statusTop = Math.max(insets.top, 24);
  const measuredRoot = rootHeight || height;
  const osShrankBy = isKeyboardOpen
    ? Math.max(0, (baseHeightRef.current || height) - measuredRoot)
    : 0;
  const remainingKeyboardLift = isKeyboardOpen
    ? Math.max(0, keyboardHeight - osShrankBy)
    : 0;
  const visibleHeight = measuredRoot - remainingKeyboardLift;

  const restingMaxSheetHeight = Math.max(height - statusTop - 132, 440);
  const keyboardMaxSheetHeight = Math.max(
    visibleHeight - statusTop - spacing.sm,
    240,
  );
  const maxSheetHeight = isKeyboardOpen
    ? Math.min(restingMaxSheetHeight, keyboardMaxSheetHeight)
    : restingMaxSheetHeight;

  return (
    <AuthSheetScrollContext.Provider value={scrollContextValue}>
      <View
        style={styles.authRoot}
        onLayout={event => {
          const nextHeight = event?.nativeEvent?.layout?.height;
          if (nextHeight > 0) {
            setRootHeight(nextHeight);
          }
        }}
      >
        <StatusBar
          barStyle="dark-content"
          backgroundColor="transparent"
          translucent
        />

        {/* Live Home Screen Background + Semi-Transparent Dark Overlay */}
        <View pointerEvents="none" style={styles.authBackdropLayer}>
          {backdrop}
          <View style={styles.authDimOverlay} />
        </View>

        {/* Bottom-Anchored Peach Outer Sheet + Bright White Inner Card */}
        <KeyboardAvoidingView
          behavior="padding"
          style={styles.authKeyboardAvoid}
        >
          <View style={[styles.authSheetFlex, { maxHeight: maxSheetHeight }]}>
            <View
              style={[
                styles.authSheet,
                shadows.panel,
                {
                  paddingBottom: isKeyboardOpen
                    ? spacing.sm
                    : Math.max(insets.bottom, spacing.md + 2),
                },
              ]}
            >
              <View style={styles.handleWrap}>
                <View style={styles.dragHandle} />
              </View>

              <ScrollView
                ref={scrollViewRef}
                bounces={false}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                scrollEventThrottle={16}
                onScroll={event => {
                  scrollOffsetRef.current =
                    event?.nativeEvent?.contentOffset?.y || 0;
                }}
                contentContainerStyle={[
                  styles.authCardScroll,
                  isKeyboardOpen && styles.authCardScrollKeyboard,
                ]}
              >
                <View
                  style={[
                    styles.authCard,
                    shadows.card,
                    isKeyboardOpen && styles.authCardKeyboard,
                  ]}
                >
                  <View
                    style={[
                      styles.logoWrap,
                      isKeyboardOpen && styles.logoWrapKeyboard,
                    ]}
                  >
                    <ClocheLogo size={isKeyboardOpen ? 92 : 136} />
                  </View>
                  {children}
                </View>
              </ScrollView>
            </View>
          </View>
        </KeyboardAvoidingView>
      </View>
    </AuthSheetScrollContext.Provider>
  );
}

const styles = StyleSheet.create({
  modalRoot: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.backdrop,
  },
  sheet: {
    backgroundColor: colors.peachSurface,
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
  },
  handleWrap: {
    alignItems: 'center',
    paddingVertical: spacing.xs + 1,
  },
  dragHandle: {
    width: 42,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D4D6DC',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '600',
    color: colors.textCharcoal,
  },
  closeButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  authRoot: {
    flex: 1,
    backgroundColor: colors.peachBg,
    justifyContent: 'flex-end',
  },
  authBackdropLayer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.peachBg,
    overflow: 'hidden',
  },
  authDimOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(15, 16, 20, 0.45)',
  },
  authKeyboardAvoid: {
    flex: 1,
    width: '100%',
    justifyContent: 'flex-end',
  },
  authSheetFlex: {
    width: '100%',
    flexShrink: 1,
    justifyContent: 'flex-end',
  },
  authSheet: {
    flexShrink: 1,
    maxHeight: '100%',
    backgroundColor: colors.peachBg,
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    paddingTop: spacing.xs + 2,
  },
  authCardScroll: {
    paddingHorizontal: spacing.md + 2,
    paddingTop: spacing.xs + 2,
    paddingBottom: spacing.xs,
  },
  authCardScrollKeyboard: {
    paddingBottom: spacing.md,
  },
  authCard: {
    backgroundColor: colors.white,
    borderRadius: radii.lg + 2,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl + 4,
    paddingBottom: spacing.xl + 4,
  },
  authCardKeyboard: {
    paddingTop: spacing.lg,
    paddingBottom: spacing.lg,
  },
  logoWrap: {
    alignItems: 'center',
    marginBottom: spacing.xl + 2,
  },
  logoWrapKeyboard: {
    marginBottom: spacing.md,
  },
});

export default BottomSheet;
