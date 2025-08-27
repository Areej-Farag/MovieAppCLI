import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { baseImagePath } from '../api/ApiCall';
import {
  BORDERRADIUS,
  COLORS,
  FONTFAMILY,
  FONTSIZE,
  SPACING,
} from '../theme/theme';
const CastCard = ({ actor, width, isFirst, isLast, shouldMarginAtEnd }) => {
  return (
    <View
      style={[
        styles.container,
        shouldMarginAtEnd
          ? isFirst
            ? { marginLeft: SPACING.space_20 }
            : isLast
            ? { marginRight: SPACING.space_20 }
            : { marginHorizontal: SPACING.space_8 }
          : {},
        { maxWidth: width },
      ]}
    >
      <Image
        source={{ uri: baseImagePath('w185', actor.profile_path) }}
        style={styles.image}
      />
      <Text style={styles.name} numberOfLines={1}>
        {actor.name}{' '}
      </Text>
      <Text style={styles.character} numberOfLines={1}>
        {actor.character}
      </Text>
    </View>
  );
};

export default CastCard;

const styles = StyleSheet.create({
  container: {
    // paddingVertical: SPACING.space_10,
  },
  image: {
    aspectRatio: 1920 / 2880,
    borderRadius: BORDERRADIUS.radius_25 * 4,
  },
  name: {
    alignSelf: 'stretch',
    fontSize: FONTSIZE.size_14,
    fontFamily: FONTFAMILY.poppins_semibold,
    marginTop: SPACING.space_10,
    color: COLORS.White,
  },
  character: {
    alignSelf: 'stretch',
    fontSize: FONTSIZE.size_10,
    fontFamily: FONTFAMILY.poppins_regular,
    marginTop: SPACING.space_4,
    color: COLORS.WhiteRGBA75,
  },
});
