import React, { useState } from 'react';
import { View, Text, StatusBar, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Bars3CenterLeftIcon,
  MagnifyingGlassIcon,
} from 'react-native-heroicons/outline';
import TrendingMovies from '../component/TrendingMovies';
import MovieList from '../component/MovieList';

const HomeScreen = () => {
    const [movies, setMovies] = useState([
        { id: '1', title: 'One' },
        { id: '2', title: 'Two' },
        { id: '3', title: 'Three' },
        { id: '4', title: 'Four' },
      ]);
      const [movieList,setMovieList] = useState([1,2,3,4])
      const [topMovieList,setTopMovieList] = useState([1,2,3,4])
  return (
    <View style={styles.mainCont}>
      <SafeAreaView >
        <StatusBar barStyle="light-content" backgroundColor="#222222" />
        <View style={styles.topHead}>
          <Bars3CenterLeftIcon size={30} strokeWidth={2} color="white" />
          <Text style={styles.title}>
            <Text style={styles.titleM}>M</Text>ovies
          </Text>
          <TouchableOpacity>
          <MagnifyingGlassIcon size={30} strokeWidth={2} color="white" />
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      <ScrollView>
      {/* Trending movies here  */}
      <TrendingMovies data={movies}/>
      <MovieList title="upcoming" data={movieList}/>
      <MovieList title="upcoming" data={movieList}/>
      <MovieList title="upcoming" data={movieList}/>
      </ScrollView>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  mainCont: {
    flex: 1,
    backgroundColor: '#222222',
  },
  topHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: '2%',
    paddingVertical: '1%',
  },
  title: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  titleM: {
    color: '#ff7300',
    fontWeight: 'bold',
    fontSize: 28,
  },
});
