import { View, Text, TextInput, ScrollView, TouchableOpacity, Image, FlatList } from 'react-native';
import React, { useState } from 'react';
import { Search as SearchIcon, X, Filter } from 'lucide-react-native';

const allMovies = [
  { id: '1', title: 'Dune: Part Two', year: '2024', genre: 'Sci-Fi', image: 'https://images.unsplash.com/photo-1534809027769-b00d750a6bac?w=500' },
  { id: '2', title: 'Oppenheimer', year: '2023', genre: 'Drama', image: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=500' },
  { id: '3', title: 'Poor Things', year: '2023', genre: 'Comedy', image: 'https://images.unsplash.com/photo-1533928298208-27ff66555d8d?w=500' },
  { id: '4', title: 'The Batman', year: '2022', genre: 'Action', image: 'https://images.unsplash.com/photo-1509347528160-9a47e3cd61b0?w=500' },
  { id: '5', title: 'Past Lives', year: '2023', genre: 'Romance', image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500' },
  { id: '6', title: 'The Holdovers', year: '2023', genre: 'Drama', image: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=500' },
];

const genres = ['All', 'Action', 'Drama', 'Comedy', 'Sci-Fi', 'Romance'];

const search = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');

  const filteredMovies = allMovies.filter(movie => {
    const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGenre = selectedGenre === 'All' || movie.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  return (
    <View className="flex-1 bg-gray-900">
      {/* Header */}
      <View className="px-4 pt-12 pb-4">
        <Text className="text-3xl font-bold text-white">Search</Text>
        <Text className="text-gray-400 mt-1">Find your favorite movies</Text>
      </View>

      {/* Search Bar */}
      <View className="px-4 mb-4">
        <View className="flex-row items-center bg-gray-800 rounded-xl px-4 py-2">
          <SearchIcon size={20} color="#666" />
          <TextInput
            className="flex-1 ml-2 text-white"
            placeholder="Search movies..."
            placeholderTextColor="#666"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <X size={20} color="#666" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Genre Filter */}
      <View className="mb-4">
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16 }}
        >
          {genres.map((genre) => (
            <TouchableOpacity
              key={genre}
              onPress={() => setSelectedGenre(genre)}
              className={`mr-2 px-4 py-2 rounded-full ${
                selectedGenre === genre ? 'bg-orange-500' : 'bg-gray-800'
              }`}
            >
              <Text className={selectedGenre === genre ? 'text-white font-semibold' : 'text-gray-400'}>
                {genre}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Results */}
      <ScrollView className="flex-1 px-4">
        {filteredMovies.length > 0 ? (
          filteredMovies.map((movie) => (
            <TouchableOpacity
              key={movie.id}
              className="flex-row mb-4 bg-gray-800 rounded-xl overflow-hidden"
            >
              <Image source={{ uri: movie.image }} className="w-24 h-32" />
              <View className="flex-1 p-3">
                <Text className="text-white font-semibold text-lg">{movie.title}</Text>
                <Text className="text-gray-400 mt-1">{movie.year} • {movie.genre}</Text>
              </View>
            </TouchableOpacity>
          ))
        ) : (
          <View className="items-center justify-center py-10">
            <SearchIcon size={50} color="#333" />
            <Text className="text-gray-600 mt-4 text-lg">No movies found</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default search;