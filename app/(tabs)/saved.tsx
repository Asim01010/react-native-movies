import { View, Text, ScrollView, TouchableOpacity, Image, FlatList } from "react-native";
import { Bookmark, Heart, Clock } from "lucide-react-native";

const savedMovies = [
  {
    id: '1',
    title: 'Dune: Part Two',
    rating: 8.7,
    image: 'https://images.unsplash.com/photo-1534809027769-b00d750a6bac?w=500',
    savedDate: '2 days ago',
  },
  {
    id: '2',
    title: 'Oppenheimer',
    rating: 8.9,
    image: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=500',
    savedDate: '5 days ago',
  },
  {
    id: '3',
    title: 'Poor Things',
    rating: 8.4,
    image: 'https://images.unsplash.com/photo-1533928298208-27ff66555d8d?w=500',
    savedDate: '1 week ago',
  },
];

export default function SavedScreen() {
  return (
    <View className="flex-1 bg-gray-900">
      {/* Header */}
      <View className="px-4 pt-12 pb-4">
        <Text className="text-3xl font-bold text-white">My List</Text>
        <Text className="text-gray-400 mt-1">Movies you've saved</Text>
      </View>

      {savedMovies.length > 0 ? (
        <ScrollView className="flex-1 px-4">
          {savedMovies.map((movie) => (
            <TouchableOpacity
              key={movie.id}
              className="flex-row mb-4 bg-gray-800 rounded-xl overflow-hidden"
            >
              <Image source={{ uri: movie.image }} className="w-24 h-32" />
              <View className="flex-1 p-3">
                <Text className="text-white font-semibold text-lg">{movie.title}</Text>
                <View className="flex-row items-center mt-2">
                  <Heart size={16} color="#f97316" fill="#f97316" />
                  <Text className="text-gray-400 text-sm ml-1">{movie.rating}</Text>
                </View>
                <View className="flex-row items-center mt-2">
                  <Clock size={14} color="#666" />
                  <Text className="text-gray-500 text-xs ml-1">Saved {movie.savedDate}</Text>
                </View>
              </View>
              <View className="p-3">
                <Bookmark size={20} color="#f97316" fill="#f97316" />
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      ) : (
        <View className="flex-1 items-center justify-center px-4">
          <Bookmark size={80} color="#333" />
          <Text className="text-gray-600 text-lg mt-4 text-center">No saved movies yet</Text>
          <Text className="text-gray-700 text-center mt-2">
            Movies you save will appear here
          </Text>
        </View>
      )}
    </View>
  );
}