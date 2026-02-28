import { View, Text, ScrollView, Image, TouchableOpacity, FlatList } from 'react-native';
import { Link } from 'expo-router';
import { Play, Star, TrendingUp } from 'lucide-react-native';

// Dummy movie data
const trendingMovies = [
  {
    id: '1',
    title: 'Dune: Part Two',
    rating: 8.7,
    image: 'https://images.unsplash.com/photo-1534809027769-b00d750a6bac?w=500',
    genre: 'Sci-Fi',
  },
  {
    id: '2',
    title: 'Oppenheimer',
    rating: 8.9,
    image: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=500',
    genre: 'Drama',
  },
  {
    id: '3',
    title: 'Poor Things',
    rating: 8.4,
    image: 'https://images.unsplash.com/photo-1533928298208-27ff66555d8d?w=500',
    genre: 'Comedy',
  },
];

const popularMovies = [
  {
    id: '4',
    title: 'The Batman',
    rating: 8.3,
    image: 'https://images.unsplash.com/photo-1509347528160-9a47e3cd61b0?w=500',
  },
  {
    id: '5',
    title: 'Killers of the Flower Moon',
    rating: 8.2,
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500',
  },
  {
    id: '6',
    title: 'Past Lives',
    rating: 8.1,
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500',
  },
  {
    id: '7',
    title: 'The Holdovers',
    rating: 8.0,
    image: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=500',
  },
];

export default function HomeScreen() {
  const renderMovieCard = ({ item }) => (
    <Link href={`/movies/${item.id}`} asChild>
      <TouchableOpacity className="mr-4 w-36">
        <Image
          source={{ uri: item.image }}
          className="w-36 h-52 rounded-2xl"
        />
        <View className="mt-2">
          <Text className="text-white font-semibold" numberOfLines={1}>
            {item.title}
          </Text>
          <View className="flex-row items-center mt-1">
            <Star size={14} color="#f97316" fill="#f97316" />
            <Text className="text-gray-400 text-sm ml-1">{item.rating}</Text>
          </View>
        </View>
      </TouchableOpacity>
    </Link>
  );

  const renderPopularCard = ({ item }) => (
    <Link href={`/movies/${item.id}`} asChild>
      <TouchableOpacity className="flex-row mb-4 bg-gray-800 rounded-xl overflow-hidden">
        <Image
          source={{ uri: item.image }}
          className="w-20 h-24"
        />
        <View className="flex-1 p-3">
          <Text className="text-white font-semibold">{item.title}</Text>
          <View className="flex-row items-center mt-2">
            <Star size={14} color="#f97316" fill="#f97316" />
            <Text className="text-gray-400 text-sm ml-1">{item.rating}</Text>
          </View>
        </View>
      </TouchableOpacity>
    </Link>
  );

  return (
    <ScrollView className="flex-1 bg-gray-900">
      {/* Header */}
      <View className="px-4 pt-12 pb-4">
        <Text className="text-3xl font-bold text-white">Watch<span className="text-orange-500">Movie</span></Text>
        <Text className="text-gray-400 mt-1">Discover amazing movies</Text>
      </View>

      {/* Featured Banner */}
      <View className="px-4 mb-6">
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500' }}
          className="w-full h-48 rounded-2xl"
        />
        <View className="absolute bottom-4 left-8">
          <Text className="text-white text-2xl font-bold">Dune: Part Two</Text>
          <View className="flex-row items-center mt-1">
            <Play size={16} color="#f97316" />
            <Text className="text-orange-500 ml-2">Watch Trailer</Text>
          </View>
        </View>
      </View>

      {/* Trending Section */}
      <View className="mb-6">
        <View className="flex-row items-center justify-between px-4 mb-3">
          <View className="flex-row items-center">
            <TrendingUp size={20} color="#f97316" />
            <Text className="text-white text-lg font-semibold ml-2">Trending Now</Text>
          </View>
          <TouchableOpacity>
            <Text className="text-orange-500">See All</Text>
          </TouchableOpacity>
        </View>
        
        <FlatList
          data={trendingMovies}
          renderItem={renderMovieCard}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingLeft: 16, paddingRight: 8 }}
        />
      </View>

      {/* Popular Section */}
      <View className="mb-6 px-4">
        <Text className="text-white text-lg font-semibold mb-3">Popular Movies</Text>
        <FlatList
          data={popularMovies}
          renderItem={renderPopularCard}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
        />
      </View>
    </ScrollView>
  );
}