import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { colors } from '../../../theme/colors';
import { spacing } from '../../../theme/spacing';

export function NutritionInfo({ calories = 28, protein = 6, carbs = 38 }) {
  return (
    <Text style={styles.text}>
      * {calories} kcal, {protein}g Protein, {carbs}g Carbs
      {'\n'}* Contains gluten, Mustard, Milk
    </Text>
  );
}

const styles = StyleSheet.create({
  text: {
    color: colors.textCharcoal,
    fontSize: 9,
    lineHeight: 13,
    marginTop: spacing.xs,
  },
});

export default NutritionInfo;
