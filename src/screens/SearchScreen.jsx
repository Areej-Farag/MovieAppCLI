import {
  ActivityIndicator,
  Keyboard,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  Dimensions,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import React, { useState } from 'react';
import InputHeader from '../components/InputHeader';
import { COLORS, SPACING } from '../theme/theme';
import { searchMovies } from '../api/ApiCall';
import { useNavigation } from '@react-navigation/native';
import SubMovieCard from '../components/SubMovieCard';
import { flatten } from 'react-native/types_generated/Libraries/StyleSheet/StyleSheetExports';
const { width } = Dimensions.get('window');
const SearchScreen = () => {
  const navigation = useNavigation();
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const searchMovie = async keyWord => {
    try {
      const response = await fetch(searchMovies(keyWord));
      const data = await response.json();
      setSearchResults(data.results);
      setLoading(true);
    } catch (error) {
      console.log(error);
    }
  };
  const handleDetailsNavigation = id => {
    navigation.navigate('Details', { id });
  };
  return (
    <View style={styles.ScrollViewContainer}>
      <StatusBar hidden={true} />
      <View>
        <FlatList
          ListHeaderComponent={
            <View style={styles.HeaderContainer}>
              <InputHeader searchHandler={searchMovie} />
            </View>
          }
          contentContainerStyle={styles.FlatListContainer}
          data={searchResults}
          numColumns={2}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              key={item.id}
              onPress={() => handleDetailsNavigation(item.id)}
            >
              <SubMovieCard
                shouldMarginaround={true}
                movie={item}
                shouldMarginAtEnd={false}
                width={width / 2 - SPACING.space_20 * 2}
              />
            </TouchableOpacity>
          )}
        />
      </View>
    </View>
  );
};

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
    marginTop: SPACING.space_28,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  FlatListContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    marginHorizontal: SPACING.space_20,

    gap: SPACING.space_20,
  },
});

export default SearchScreen;
