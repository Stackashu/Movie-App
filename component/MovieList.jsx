import { StyleSheet, Text, View, FlatList, Dimensions, ImageBackground, TouchableOpacity } from 'react-native'
import React from 'react'

const { width } = Dimensions.get('window');

// Placeholder images for demonstration
const placeholderImages = [
  // The Shawshank Redemption
  'https://m.media-amazon.com/images/I/51NiGlapXlL._AC_SY679_.jpg',
  // The Godfather
  'https://m.media-amazon.com/images/I/41+eK8zBwQL._AC_SY679_.jpg',
  // The Dark Knight
  'https://m.media-amazon.com/images/I/51EbJjlLQzL._AC_SY679_.jpg',
  // Pulp Fiction
  'https://m.media-amazon.com/images/I/51k0qa6qH-L._AC_SY679_.jpg',
  // Inception
  'https://m.media-amazon.com/images/I/51s+Qp1pQSL._AC_SY679_.jpg',
];

const getImageForIndex = (index) => {
  return placeholderImages[index % placeholderImages.length];
};

const MovieCard = ({ number, index }) => (
  <View style={styles.card}>
    <ImageBackground
      source={{ uri: getImageForIndex(index) }}
      style={styles.cardImage}
      imageStyle={styles.cardImage}
      resizeMode="cover"
    >
      <View style={styles.textOverlay}>
        <Text style={styles.cardNumber}>{number}</Text>
        <Text style={styles.cardTitle}>Movie #{number}</Text>
      </View>
    </ImageBackground>
  </View>
);

const MovieList = ({ title, data = [] }) => {
  return (
    <View style={styles.container}>
      <View style={styles.titleRow}>
        <Text style={styles.titleText}>
          {title ? title.charAt(0).toUpperCase() + title.slice(1) : 'Movies'}
        </Text>
        <TouchableOpacity>
          <Text style={styles.seeAllText}>See all</Text>
        </TouchableOpacity>
      </View>
      {Array.isArray(data) && data.length > 0 ? (
        <FlatList
          data={data}
          keyExtractor={(item, index) => item.toString() + index}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.flatListContent}
          renderItem={({ item, index }) => <MovieCard number={item} index={index} />}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No movies to show.</Text>
        </View>
      )}
    </View>
  );
};

export default MovieList

const styles = StyleSheet.create({
  container: {
    marginVertical: 20,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // marginHorizontal: 16,
    // marginBottom: 10,
    backgroundColor: '#232323',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: '2%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 2,
  },
  titleText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  seeAllText: {
    color: '#ff7300',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  flatListContent: {
    paddingHorizontal: 8,
  },
  card: {
    width: width * 0.4,
    height: width * 0.55,
    borderRadius: 18,
    marginRight: 16,
    overflow: 'hidden',
    shadowColor: '#ff7300',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
    borderWidth: 2,
    borderColor: '#ff7300',
    backgroundColor: '#333',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    // No background, text is directly on image
  },
  cardNumber: {
    fontSize: 48,
    color: '#ff7300',
    fontWeight: 'bold',
    marginBottom: 8,
    textShadowColor: '#000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 6,
    backgroundColor: 'transparent',
  },
  cardTitle: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '600',
    letterSpacing: 0.5,
    textShadowColor: '#000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 6,
    backgroundColor: 'transparent',
  },
  emptyContainer: {
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#222',
    borderRadius: 12,
    marginHorizontal: 16,
  },
  emptyText: {
    color: '#aaa',
    fontSize: 16,
  },
});