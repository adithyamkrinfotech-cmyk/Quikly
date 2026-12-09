import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { colors } from '../../theme/colors';
import { SafeArea } from './SafeArea';

/**
 * Standard screen container with StatusBar configuration and optional SafeArea insets.
 */
export function Screen({
  children,
  backgroundColor = colors.background,
  barStyle = 'dark-content',
  statusBarColor,
  translucent = false,
  useSafeArea = true,
  edges = ['top', 'bottom'],
  style,
}) {
  const Container = useSafeArea ? SafeArea : View;
  const containerProps = useSafeArea ? { edges } : {};

  return (
    <View style={[styles.root, { backgroundColor }]}>
      <StatusBar
        barStyle={barStyle}
        backgroundColor={statusBarColor || backgroundColor}
        translucent={translucent}
      />
      <Container {...containerProps} style={[styles.root, style]}>
        {children}
      </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});

export default Screen;
