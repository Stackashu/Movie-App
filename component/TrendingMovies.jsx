import { StyleSheet, Text, View, Dimensions, FlatList ,TouchableWithoutFeedback} from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const Movies = ({ item,handleClick }) => (
  <TouchableWithoutFeedback onPress={() => handleClick(item)}>
    <View style={[styles.movieContainer, { width: width * 0.7 }]}>
      <Text style={styles.movieTitle}>
        {item?.title || 'No Title'}
      </Text>
    </View>
  </TouchableWithoutFeedback>
);

const TrendingMovies = ({ data = [] }) => {
    const navigation = useNavigation()
    const handleClick = (()=>{
     navigation.navigate("Movies",item)
    })
  return (
    <View style={styles.mainHead}>
      <Text style={styles.headName}>Trending Movies</Text>
      {Array.isArray(data) && data.length > 0 ? (
        <FlatList
          data={data}
          keyExtractor={(item, index) => item.id?.toString() || index.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.flatListContent}
          renderItem={({ item }) => (
            <Movies item={item} handleClick={handleClick} />
          )}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No trending movies available.</Text>
        </View>
      )}
    </View>
  );
};

export default TrendingMovies;

const styles = StyleSheet.create({
  mainHead: {
    // marginBottom: 20,
  },
  headName: {
    color: 'white',
    fontSize: 20,
    fontWeight: '500',
    paddingHorizontal: '2%',
    marginBottom: 10,
  },
  emptyContainer: {
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#222',
    borderRadius: 8,
  },
  emptyText: {
    color: '#aaa',
    fontSize: 16,
  },
  movieContainer: {
    height: width *0.8,
    backgroundColor: '#eee',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    borderRadius: 16,
  },
  movieTitle: {
    fontSize: 24,
    color: '#333',
    textAlign: 'center',
    paddingHorizontal: 10,
  },
  flatListContent: {
    paddingHorizontal: 8,
  },
});