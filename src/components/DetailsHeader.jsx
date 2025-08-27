import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import CustomIcon from './CustomIcon';
import { BORDERRADIUS, COLORS, FONTSIZE, SPACING } from '../theme/theme';
const DetailsHeader = ({ headerText, name, handleIconPress }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={handleIconPress} style={styles.iconButton}>
        <CustomIcon name={name} size={FONTSIZE.size_24} color={COLORS.White} />
      </TouchableOpacity>
      <Text style={styles.headerText}>{headerText}</Text>
      <View style={styles.emptyContainer}></View>
    </View>
  );
};

export default DetailsHeader;

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // padding: SPACING.space_20,
    paddingHorizontal: SPACING.space_20,
    paddingVertical: SPACING.space_28,
  },
  headerText: {
    fontSize: FONTSIZE.size_20,
    fontFamily: 'Poppins-SemiBold',
    color: COLORS.White,
    textAlign: 'center',
  },
  emptyContainer: {
    height: 40,
    width: 40,
  },
  iconButton: {
    height: SPACING.space_20 * 2,
    width: SPACING.space_20 * 2,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: BORDERRADIUS.radius_20,
    backgroundColor: COLORS.Orange,
  },
});
