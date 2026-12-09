import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { useAccessibilitySettings } from '../hooks/useAccessibilitySettings';

const TEXT_SIZE_SCALE = {
  small: 0.9,
  medium: 1,
  large: 1.15,
  extraLarge: 1.3,
};

const AccessibleText = ({ style, ...props }) => {
  const { textSize, usePhoneTextSize } = useAccessibilitySettings();
  const resolvedStyle = StyleSheet.flatten(style) || {};
  const scale = usePhoneTextSize ? 1 : TEXT_SIZE_SCALE[textSize];
  const scaledStyle = usePhoneTextSize
    ? null
    : {
        fontSize:
          typeof resolvedStyle.fontSize === 'number'
            ? resolvedStyle.fontSize * scale
            : undefined,
        lineHeight:
          typeof resolvedStyle.lineHeight === 'number'
            ? resolvedStyle.lineHeight * scale
            : undefined,
      };

  return (
    <Text
      {...props}
      allowFontScaling={usePhoneTextSize}
      style={scaledStyle ? [style, scaledStyle] : style}
    />
  );
};

export default AccessibleText;
