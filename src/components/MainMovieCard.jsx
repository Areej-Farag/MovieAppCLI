import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { COLORS, FONTFAMILY, FONTSIZE, SPACING } from '../theme/theme';
import { baseImagePath } from '../api/ApiCall';
import CustomIcon from './CustomIcon';
const genres = {
  28: 'Action',
  12: 'Adventure',
  16: 'Animation',
  35: 'Comedy',
  80: 'Crime',
  99: 'Documentary',
  18: 'Drama',
  10751: 'Family',
  14: 'Fantasy',
  36: 'History',
  27: 'Horror',
  10402: 'Music',
  9648: 'Mystery',
  10749: 'Romance',
  878: 'Science Fiction',
  10770: 'TV Movie',
  53: 'Thriller',
  10752: 'War',
  37: 'Western',
};

const MainMovieCard = ({
  movie,
  isLast,
  isFirst,
  shouldMarginAtEnd,
  width,
  genre,
  vote_average,
  vote_count,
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
      ]}
    >
      <Image
        source={{ uri: baseImagePath('w780', movie.poster_path) }}
        style={[styles.image, { width: width }]}
      />
      <View style={styles.ratingContainer}>
        <CustomIcon name="star" size={FONTSIZE.size_20} color={COLORS.Yellow} />
        <Text style={styles.voteText}>
          {vote_average} ({vote_count})
        </Text>
      </View>
      <Text style={styles.title} numberOfLines={1}>
        {movie.title}
      </Text>
      <View style={styles.genresContainer}>
        {genre.map((item, index) => (
          <View style={styles.genresBox} key={index}>
            <Text style={styles.genresText}>{genres[item]}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export default MainMovieCard;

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
  ratingContainer: {
    flexDirection: 'row',
    gap: SPACING.space_4,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: SPACING.space_10,
  },
  voteText: {
    fontSize: FONTSIZE.size_14,
    fontFamily: FONTFAMILY.poppins_semibold,
    color: COLORS.White,
  },
  genresContainer: {
    flexDirection: 'row',
    gap: SPACING.space_10,
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginVertical: SPACING.space_20,
  },
  genresBox: {
    borderColor: COLORS.WhiteRGBA50,
    borderWidth: 1,
    borderRadius: SPACING.space_20,
    paddingHorizontal: SPACING.space_10,
    paddingVertical: SPACING.space_4,
  },
  genresText: {
    fontSize: FONTSIZE.size_10,
    fontFamily: FONTFAMILY.poppins_regular,
    color: COLORS.WhiteRGBA75,
  },
});
