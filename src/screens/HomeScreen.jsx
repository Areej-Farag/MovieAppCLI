import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
  ScrollView,
  StatusBar,
  FlatList,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { COLORS, SPACING } from '../theme/theme';
import {
  upcomingMovies,
  nowPlayingMovies,
  popularMovies,
  baseImagePath,
} from '../api/ApiCall';

import InputHeader from '../components/InputHeader';
import CategoryHeader from '../components/CategoryHeader';
import SubMovieCard from '../components/SubMovieCard';
import MainMovieCard from '../components/MainMovieCard';
const { width, height } = Dimensions.get('window');
const HomeScreen = ({ navigation }) => {
  const [nowPlayingMoviesList, setNowPlayingMoviesList] = useState([]);
  const [upcomingMoviesList, setUpcomingMoviesList] = useState([]);
  const [popularMoviesList, setPopularMoviesList] = useState([]);

  const fetchMovieData = async URL => {
    try {
      const response = await fetch(URL);
      const data = await response.json();
      return data.results;
    } catch (error) {
      console.log(error);
      return;
    }
  };
  useEffect(() => {
    const fetchNowPlayingMovies = async () => {
      const data = await fetchMovieData(nowPlayingMovies);
      setNowPlayingMoviesList([{ id: 'dummy1' }, ...data, { id: 'dummy2' }]);
    };
    const fetchUpcomingMovies = async () => {
      const data = await fetchMovieData(upcomingMovies);
      setUpcomingMoviesList(data);
    };
    const fetchPopularMovies = async () => {
      const data = await fetchMovieData(popularMovies);
      setPopularMoviesList(data);
    };
    fetchNowPlayingMovies();
    fetchUpcomingMovies();
    fetchPopularMovies();
  }, []);

  const searchMovie = async movieName => {
    navigation.navigate('Search', { movieName });
  };
  if (
    !nowPlayingMoviesList.length &&
    !upcomingMoviesList.length &&
    !popularMoviesList.length
  ) {
    return (
      <ScrollView
        bounces={false}
        contentContainerStyle={styles.ScrollViewContainer}
      >
        <StatusBar hidden={true} />
        <View style={styles.HeaderContainer}>
          <InputHeader searchHandler={searchMovie} />
        </View>
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={COLORS.Orange} />
        </View>
      </ScrollView>
    );
  }

  const handleDetailsNavigation = id => {
    navigation.navigate('Details', { id });
  };
  return (
    <ScrollView
      bounces={false}
      contentContainerStyle={styles.ScrollViewContainer}
    >
      <StatusBar hidden={true} />
      <View style={styles.HeaderContainer}>
        <InputHeader searchHandler={searchMovie} />
      </View>
      <View>
        <CategoryHeader title="Now Playing" />
        <FlatList
          data={nowPlayingMoviesList}
          horizontal={true}
          bounces={false}
          snapToInterval={width * 0.7 + SPACING.space_36}
          showsHorizontalScrollIndicator={false}
          keyExtractor={item => item.id.toString()}
          decelerationRate={0}
          contentContainerStyle={styles.FlatListContainer}
          renderItem={({ item, index }) => {
            if (item.id === 'dummy1' || item.id === 'dummy2')
              return (
                <View
                  key={item.id}
                  style={{
                    width: (width - (width * 0.7 + SPACING.space_36 * 2)) / 2,
                  }}
                />
              );
            return (
              <TouchableOpacity
                key={item.id}
                onPress={() => handleDetailsNavigation(item.id)}
              >
                <MainMovieCard
                  movie={item}
                  shouldMarginAtEnd={true}
                  width={width * 0.7}
                  isFirst={index === 0 ? true : false}
                  isLast={
                    index === nowPlayingMoviesList.length - 1 ? true : false
                  }
                  genre={item.genre_ids.slice(0, 3)}
                  vote_average={item.vote_average}
                  vote_count={item.vote_count}
                />
              </TouchableOpacity>
            );
          }}
        />
      </View>
      <View>
        <CategoryHeader title="Popular" />
        <FlatList
          data={popularMoviesList}
          horizontal={true}
          bounces={false}
          showsHorizontalScrollIndicator={false}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={styles.FlatListContainer}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              key={item.id}
              onPress={() => handleDetailsNavigation(item.id)}
            >
              <SubMovieCard
                movie={item}
                shouldMarginAtEnd={true}
                width={width / 3}
                isFirst={index === 0 ? true : false}
                isLast={index === popularMoviesList.length - 1 ? true : false}
              />
            </TouchableOpacity>
          )}
        />
      </View>
      <View>
        <CategoryHeader title="Upcoming" />
        <FlatList
          data={upcomingMoviesList}
          horizontal={true}
          bounces={false}
          showsHorizontalScrollIndicator={false}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={styles.FlatListContainer}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              key={item.id}
              onPress={() => handleDetailsNavigation(item.id)}
            >
              <SubMovieCard
                movie={item}
                shouldMarginAtEnd={true}
                width={width / 3}
                isFirst={index === 0 ? true : false}
                isLast={index === upcomingMoviesList.length - 1 ? true : false}
              />
            </TouchableOpacity>
          )}
        />
      </View>
    </ScrollView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: SPACING.space_20,
    backgroundColor: COLORS.Black,
  },
  ScrollViewContainer: {
    backgroundColor: COLORS.Black,
    flexGrow: 1,
  },
  HeaderContainer: {
    marginHorizontal: SPACING.space_36,
    marginTop: SPACING.space_28,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  FlatListContainer: {},
});
