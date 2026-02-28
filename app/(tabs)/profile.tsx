import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { Settings, Heart, Bookmark, Star, LogOut, ChevronRight } from 'lucide-react-native';

const profile = () => {
  const menuItems = [
    { icon: Heart, label: 'Favorites', count: 12, color: '#ef4444' },
    { icon: Bookmark, label: 'Watchlist', count: 8, color: '#f97316' },
    { icon: Star, label: 'Reviews', count: 5, color: '#eab308' },
  ];

  return (
    <ScrollView className="flex-1 bg-gray-900">
      {/* Header */}
      <View className="px-4 pt-12 pb-4">
        <View className="flex-row justify-between items-center">
          <Text className="text-3xl font-bold text-white">Profile</Text>
          <TouchableOpacity>
            <Settings size={24} color="#f97316" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Profile Info */}
      <View className="items-center mb-8">
        <View className="relative">
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=500' }}
            className="w-24 h-24 rounded-full border-3 border-orange-500"
          />
          <View className="absolute bottom-0 right-0 w-6 h-6 bg-green-500 rounded-full border-2 border-gray-900" />
        </View>
        <Text className="text-white text-xl font-bold mt-3">John Doe</Text>
        <Text className="text-gray-400">john.doe@example.com</Text>
        
        {/* Stats */}
        <View className="flex-row mt-6 space-x-8">
          <View className="items-center">
            <Text className="text-white text-xl font-bold">48</Text>
            <Text className="text-gray-400">Movies</Text>
          </View>
          <View className="items-center">
            <Text className="text-white text-xl font-bold">12</Text>
            <Text className="text-gray-400">Reviews</Text>
          </View>
          <View className="items-center">
            <Text className="text-white text-xl font-bold">3</Text>
            <Text className="text-gray-400">Lists</Text>
          </View>
        </View>
      </View>

      {/* Menu Items */}
      <View className="px-4">
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            className="flex-row items-center justify-between py-4 border-b border-gray-800"
          >
            <View className="flex-row items-center">
              <View className="w-10 h-10 rounded-full bg-gray-800 items-center justify-center">
                <item.icon size={20} color={item.color} />
              </View>
              <Text className="text-white ml-3">{item.label}</Text>
            </View>
            <View className="flex-row items-center">
              <Text className="text-gray-400 mr-2">{item.count}</Text>
              <ChevronRight size={20} color="#666" />
            </View>
          </TouchableOpacity>
        ))}

        {/* Logout Button */}
        <TouchableOpacity className="flex-row items-center py-4 mt-4">
          <View className="w-10 h-10 rounded-full bg-red-500/10 items-center justify-center">
            <LogOut size={20} color="#ef4444" />
          </View>
          <Text className="text-red-500 ml-3">Log Out</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default profile;