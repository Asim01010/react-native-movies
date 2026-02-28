import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { Link, useLocalSearchParams, router } from 'expo-router';
import { ArrowLeft, Play, Star, Heart, Bookmark, Clock, Calendar } from 'lucide-react-native';

const movieDetails = {
  '1': {
    title: 'Dune: Part Two',
    year: '2024',
    duration: '2h 46m',
    rating: 8.7,
    genre: ['Sci-Fi', 'Adventure'],
    description: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.',
    image: 'https://images.unsplash.com/photo-1534809027769-b00d750a6bac?w=500',
    cast: ['Timothée Chalamet', 'Zendaya', 'Rebecca Ferguson'],
    director: 'Denis Villeneuve',
  },
  '2': {
    title: 'Oppenheimer',
    year: '2023',
    duration: '3h 0m',
    rating: 8.9,
    genre: ['Drama', 'History'],
    description: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.',
    image: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=500',
    cast: ['Cillian Murphy', 'Emily Blunt', 'Robert Downey Jr.'],
    director: 'Christopher Nolan',
  },
  '3': {
    title: 'Poor Things',
    year: '2023',
    duration: '2h 21m',
    rating: 8.4,
    genre: ['Comedy', 'Drama'],
    description: 'The incredible tale about the fantastical evolution of Bella Baxter, a young woman brought back to life by the brilliant scientist Dr. Godwin Baxter.',
    image: 'https://images.unsplash.com/photo-1533928298208-27ff66555d8d?w=500',
    cast: ['Emma Stone', 'Mark Ruffalo', 'Willem Dafoe'],
    director: 'Yorgos Lanthimos',
  },
};

const Details = () => {
  const { id } = useLocalSearchParams();
  const movie = movieDetails[id as keyof typeof movieDetails] || movieDetails['1'];

  return (
    <View className="flex-1 bg-gray-900">
      {/* Back Button */}
      <TouchableOpacity
        onPress={() => router.back()}
        className="absolute top-12 left-4 z-10 w-10 h-10 bg-gray-900/50 rounded-full items-center justify-center"
      >
        <ArrowLeft size={24} color="white" />
      </TouchableOpacity>

      {/* Favorite & Save Buttons */}
      <View className="absolute top-12 right-4 z-10 flex-row">
        <TouchableOpacity className="w-10 h-10 bg-gray-900/50 rounded-full items-center justify-center mr-2">
          <Heart size={20} color="white" />
        </TouchableOpacity>
        <TouchableOpacity className="w-10 h-10 bg-gray-900/50 rounded-full items-center justify-center">
          <Bookmark size={20} color="white" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1">
        {/* Hero Image */}
        <Image
          source={{ uri: movie.image }}
          className="w-full h-96"
        />
        
        <View className="px-4 -mt-20">
          {/* Movie Info Card */}
          <View className="bg-gray-800 rounded-2xl p-5">
            <Text className="text-white text-2xl font-bold">{movie.title}</Text>
            
            <View className="flex-row items-center mt-2">
              <Star size={18} color="#f97316" fill="#f97316" />
              <Text className="text-white ml-1 font-semibold">{movie.rating}</Text>
              <Text className="text-gray-400 ml-4">•</Text>
              <Calendar size={16} color="#666" className="ml-4" />
              <Text className="text-gray-400 ml-1">{movie.year}</Text>
              <Text className="text-gray-400 ml-4">•</Text>
              <Clock size={16} color="#666" className="ml-4" />
              <Text className="text-gray-400 ml-1">{movie.duration}</Text>
            </View>

            <View className="flex-row mt-3">
              {movie.genre.map((g, index) => (
                <View key={g} className="bg-gray-700 rounded-full px-3 py-1 mr-2">
                  <Text className="text-orange-500 text-sm">{g}</Text>
                </View>
              ))}
            </View>

            <Text className="text-gray-300 mt-4 leading-6">
              {movie.description}
            </Text>

            {/* Director */}
            <View className="mt-4 pt-4 border-t border-gray-700">
              <Text className="text-gray-400">Director</Text>
              <Text className="text-white mt-1 font-semibold">{movie.director}</Text>
            </View>

            {/* Cast */}
            <View className="mt-4">
              <Text className="text-gray-400">Cast</Text>
              <View className="flex-row flex-wrap mt-2">
                {movie.cast.map((actor, index) => (
                  <View key={actor} className="bg-gray-700 rounded-full px-3 py-1 mr-2 mb-2">
                    <Text className="text-white text-sm">{actor}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Watch Trailer Button */}
            <TouchableOpacity className="mt-6 bg-orange-500 rounded-xl py-3 flex-row items-center justify-center">
              <Play size={20} color="white" fill="white" />
              <Text className="text-white font-semibold ml-2">Watch Trailer</Text>
            </TouchableOpacity>
          </View>

          {/* Back to Home Link */}
          <Link href="/" className="mt-6 mb-10 text-center text-orange-500">
            Back to Home
          </Link>
        </View>
      </ScrollView>
    </View>
  );
};

export default Details;