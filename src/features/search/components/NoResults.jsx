import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../../../theme/colors';
import { spacing } from '../../../theme/spacing';
import { PopularSearches } from './PopularSearches';

/**
 * No-results header message + Popular Searches strip shown when query matches zero restaurants.
 */
export function NoResults({ query, popularSearches = [], onSelectSearch }) {
  return (
    <View style={styles.container}>
      <Text style={styles.message}>
        Sorry we couldn&apos;t find &ldquo;{query}&rdquo;
      </Text>

      <PopularSearches
        searches={popularSearches}
        onSelectSearch={onSelectSearch}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  message: {
    paddingHorizontal: spacing.xl,
    marginTop: spacing.lg,
    fontSize: 15,
    fontWeight: '500',
    color: colors.textCharcoal,
  },
});

export default NoResults;
