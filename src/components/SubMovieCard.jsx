import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { COLORS, FONTFAMILY, FONTSIZE, SPACING } from '../theme/theme';
import { baseImagePath } from '../api/ApiCall';

const SubMovieCard = ({
  movie,
  isLast,
  isFirst,
  shouldMarginAtEnd,
  width,
  shouldMarginaround,
}) => {
  return (
    <View
      style={[
        styles.container,
        shouldMarginAtEnd
          ? isFirst
            ? { marginLeft: SPACING.space_20 }
            : isLast
            ? { marginRight: SPACING.space_20 }
            : { marginHorizontal: SPACING.space_20 }
          : {},
        { maxWidth: width },
        shouldMarginaround ? { marginHorizontal: SPACING.space_12 } : {},
      ]}
    >
      <Image
        source={{ uri: baseImagePath('w342', movie.poster_path) }}
        style={[styles.image, { width: width }]}
      />

      <Text style={styles.title} numberOfLines={1}>
        {movie.title}
      </Text>
    </View>
  );
};

export default SubMovieCard;

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flex: 1,
    backgroundColor: COLORS.Black,
  },
  title: {
    fontSize: FONTSIZE.size_14,
    fontWeight: FONTFAMILY.poppins_semibold,
    fontFamily: FONTFAMILY.poppins_semibold,
    color: COLORS.White,
    textAlign: 'center',
    paddingVertical: SPACING.space_10,
  },
  image: {
    aspectRatio: 2 / 3,
    borderRadius: SPACING.space_20,
  },
});
