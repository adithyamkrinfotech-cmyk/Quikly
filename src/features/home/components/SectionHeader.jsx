import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../../../theme/colors';
import { spacing } from '../../../theme/spacing';

export function SectionHeader({ title, titleStyle }) {
  return (
    <View style={styles.row}>
      <Text style={[styles.title, titleStyle]}>{title}</Text>
      <View style={styles.line} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.md,
  },
  title: {
    fontSize: 12.5,
    fontWeight: '500',
    letterSpacing: 0.6,
    color: colors.textSecondary,
    marginRight: spacing.md,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: colors.divider,
  },
});

export default SectionHeader;
