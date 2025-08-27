import {
  ActivityIndicator,
  FlatList,
  Image,
  ImageBackground,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect } from 'react';
import { movieDetails, movieCastDetails, baseImagePath } from '../api/ApiCall';
import {
  BORDERRADIUS,
  COLORS,
  FONTFAMILY,
  FONTSIZE,
  SPACING,
} from '../theme/theme';
import DetailsHeader from '../components/DetailsHeader';
import LinearGradient from 'react-native-linear-gradient';
import CustomIcon from '../components/CustomIcon';
import CategoryHeader from '../components/CategoryHeader';
import CastCard from '../components/CastCard';
import { Button } from 'react-native/types_generated/index';
const DetailesScreen = ({ route, navigation }) => {
  const { id } = route.params;
  const [movie, setMovie] = React.useState(undefined);
  const [movieCast, setMovieCast] = React.useState(undefined);
  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        const response = await fetch(movieDetails(id));
        const data = await response.json();
        setMovie(data);
      } catch (error) {
        console.log(error);
      }
    };
    const fetchCastDetails = async () => {
      try {
        const response = await fetch(movieCastDetails(id));
        const data = await response.json();
        setMovieCast(data.cast);
      } catch (error) {
        console.log(error);
      }
    };
    fetchCastDetails();
    fetchMovieDetails();
  }, [id]);
  console.log(' movieCast', movieCast);
  // console.log(movie);
  if (movie == null || movieCast == null) {
    return (
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.ScrollViewContainer}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        <View>
          <DetailsHeader
            name={'close'}
            headerText={'Movie Details'}
            handleIconPress={() => navigation.goBack()}
          />
        </View>

        <View style={styles.LoadingContainer}>
          <ActivityIndicator size={'large'} color={COLORS.Orange} />
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.ScrollViewContainer}
      showsVerticalScrollIndicator={false}
      bounces={false}
    >
      <StatusBar hidden={true} />
      <ImageBackground
        source={{ uri: baseImagePath('w780', movie.backdrop_path) }}
        style={styles.ImageBackground}
      >
        <LinearGradient
          colors={[COLORS.BlackRGB10, COLORS.Black]}
          style={styles.LinearGradient}
        >
          <View>
            <DetailsHeader
              name={'close'}
              headerText={'Movie Details'}
              handleIconPress={() => navigation.goBack()}
            />
          </View>
        </LinearGradient>
      </ImageBackground>
      <View style={[styles.ImageBackground, { backgroundColor: COLORS.Black }]}>
        <Image
          source={{ uri: baseImagePath('w342', movie.poster_path) }}
          style={styles.cardImage}
        />
      </View>
      <View style={styles.timeContainer}>
        <CustomIcon
          name={'clock'}
          size={FONTSIZE.size_16}
          color={COLORS.White}
        />
        <Text style={styles.timeText}>
          {Math.floor(movie.runtime / 60)} h {movie.runtime % 60} min
        </Text>
      </View>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>{movie.original_title}</Text>
        <View style={styles.genresContainer}>
          {movie?.genres.map((item, index) => (
            <View style={styles.genresBox}>
              <Text key={index} style={styles.genresText}>
                {item.name}
              </Text>
            </View>
          ))}
        </View>
        <Text style={styles.tagLine}>{movie?.tagline}</Text>
      </View>
      <View style={styles.infoContainer}>
        <View style={styles.ratingContainer}>
          <View style={styles.voteContainer}>
            <CustomIcon
              name={'star'}
              size={FONTSIZE.size_20}
              color={COLORS.Yellow}
            />
            <Text style={styles.voteText}>
              {movie?.vote_average} ({movie?.vote_count})
            </Text>
          </View>
          <Text style={styles.voteText}>
            {movie?.release_date.substring(8, 10)}{' '}
            {new Date(movie?.release_date).toLocaleString('default', {
              month: 'long',
            })}{' '}
            {movie?.release_date.substring(0, 4)}
          </Text>
        </View>
      </View>
      <Text style={styles.overviewTitle}>{movie?.overview}</Text>
      <View style={styles.castContainer}>
        <CategoryHeader title={'Cast'} />
        <FlatList
          horizontal
          data={movieCast}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.castFlatListContainer}
          keyExtractor={item => item.cast_id.toString()}
          renderItem={({ item, index }) => (
            <CastCard
              actor={item}
              shouldMarginAtEnd={true}
              width={80}
              isFirst={index === 0}
              isLast={index === movieCast.length - 1}
            />
          )}
        />
      </View>
      <View style={styles.ButtonContainer}>
        <TouchableOpacity
          style={styles.ButtonSeat}
          onPress={() => {
            navigation.navigate('BookingSeat', {
              bg_image: baseImagePath('w780', movie.backdrop_path),
              posterImage: baseImagePath('w780', movie.poster_path),
              movie: movie,
            });
          }}
        >
          <Text style={styles.ButtonText}>Select Seats</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default DetailesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.Black,
  },
  LoadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: FONTSIZE.size_20,
    fontFamily: FONTFAMILY.poppins_regular,
    color: COLORS.White,
    textAlign: 'center',
    paddingHorizontal: SPACING.space_20,
    // paddingVertical: SPACING.space_10,
  },
  ScrollViewContainer: {
    backgroundColor: COLORS.Black,
    flexGrow: 1,
  },
  ImageBackground: {
    width: '100%',
    aspectRatio: 3072 / 1727,
    resizeMode: 'cover',

    borderTopLeftRadius: BORDERRADIUS.radius_25,
    borderTopRightRadius: BORDERRADIUS.radius_25,
  },
  LinearGradient: {
    height: '100%',
  },
  cardImage: {
    width: '60%',
    aspectRatio: 200 / 300,
    position: 'absolute',
    bottom: 0,
    alignSelf: 'center',
  },
  timeContainer: {
    marginVertical: SPACING.space_15,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: SPACING.space_10,
  },
  timeText: {
    fontSize: FONTSIZE.size_14,
    fontFamily: FONTFAMILY.poppins_medium,
    color: COLORS.White,
  },
  genresContainer: {
    flexDirection: 'row',
    gap: SPACING.space_10,
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginVertical: SPACING.space_10,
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
  tagLine: {
    fontFamily: FONTFAMILY.poppins_thin,
    fontSize: FONTSIZE.size_14,
    fontStyle: 'italic',
    color: COLORS.White,
    marginHorizontal: SPACING.space_36,
    textAlign: 'center',
    marginVertical: SPACING.space_15,
  },
  infoContainer: {
    marginVertical: SPACING.space_10,
    marginHorizontal: SPACING.space_20,
  },
  ratingContainer: {
    flexDirection: 'row',
    gap: SPACING.space_20,
    alignItems: 'center',
    // marginVertical: SPACING.space_10,
  },
  voteContainer: {
    flexDirection: 'row',
    gap: SPACING.space_4,
  },
  voteText: {
    fontSize: FONTSIZE.size_12,
    fontFamily: FONTFAMILY.poppins_semibold,
    color: COLORS.White,
  },
  overviewTitle: {
    fontSize: FONTSIZE.size_14,
    fontFamily: FONTFAMILY.poppins_light,
    color: COLORS.White,
    marginHorizontal: SPACING.space_20,
    // marginVertical: SPACING.space_10,
  },
  castFlatListContainer: {
    marginHorizontal: SPACING.space_20,
    marginBottom: SPACING.space_20,
    gap: SPACING.space_10,
  },
  ButtonContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.space_20,
  },
  ButtonSeat: {
    marginHorizontal: SPACING.space_20,
    marginVertical: SPACING.space_10,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.space_20,
    backgroundColor: COLORS.Orange,
    borderRadius: BORDERRADIUS.radius_25,
  },
  ButtonText: {
    fontSize: FONTSIZE.size_16,
    fontFamily: FONTFAMILY.poppins_semibold,
    color: COLORS.White,
    textAlign: 'center',
    paddingVertical: SPACING.space_10,
    backgroundColor: COLORS.Primary,
    borderRadius: BORDERRADIUS.radius_25,
  },
});
