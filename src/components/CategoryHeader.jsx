import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { COLORS, FONTFAMILY, FONTSIZE, SPACING } from '../theme/theme';
const CategoryHeader = ({ title }) => {
  return <Text style={styles.title}>{title}</Text>;
};

export default CategoryHeader;

const styles = StyleSheet.create({
  title: {
    fontSize: FONTSIZE.size_20,
    fontWeight: FONTFAMILY.poppins_semibold,
    fontFamily: FONTFAMILY.poppins_semibold,
    color: COLORS.White,
    paddingVertical: SPACING.space_28,
    paddingHorizontal: SPACING.space_36,
  },
});
