import { useEffect } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

import {
  useRestaurantStore,
  type RestaurantState,
} from "@/stores/restaurantStore";

import restaurants from "@/mocks/restaurants";

const RestaurantSection = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  // const restaurants = useRestaurantStore((s: RestaurantState) => s.restaurants);
  const isLoading = useRestaurantStore((s: RestaurantState) => s.isLoading);
  const error = useRestaurantStore((s: RestaurantState) => s.error);
  const fetchRestaurants = useRestaurantStore(
    (s: RestaurantState) => s.fetchRestaurants,
  );
  

  useEffect(() => {
    void fetchRestaurants();
  }, [fetchRestaurants]);

  if (isLoading && restaurants.length === 0) {
    return (
      <View className="flex-1 items-center justify-center py-10">
        <ActivityIndicator size="small" color="#F97316" />
      </View>
    );
  }

  if (error && restaurants.length === 0) {
    return (
      <View className="flex-1 items-center justify-center gap-3 py-10 px-4">
        <Text className="text-sm text-gray-600 text-center">{error}</Text>
        <Pressable
          onPress={() => void fetchRestaurants()}
          className="px-4 py-2 rounded-lg bg-orange-500"
        >
          <Text className="text-white font-semibold">ลองใหม่อีกครั้ง</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View className="flex-1">
      <FlatList
        data={restaurants}
        keyExtractor={(item) => item.id}
        refreshing={isLoading}
        onRefresh={() => void fetchRestaurants()}
        contentContainerStyle={{
          paddingBottom: Math.max(insets.bottom - 20, 16),
        }}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        ListEmptyComponent={
          <View className="py-10 items-center">
            <Text className="text-gray-500">ยังไม่มีร้านอาหาร</Text>
          </View>
        }
        renderItem={({ item }) => (
          <Pressable
            className="flex-row items-center gap-5 py-2 border-b border-b-gray-400"
            onPress={() => {
              router.push({
                pathname: "/restaurants/[id]",
                params: { id: item.id },
              });
            }}
          >
            <Image
              source={{ uri: item.image }}
              style={{ width: 90, height: 90, borderRadius: 8 }}
              resizeMode="cover"
            />

            <View className="flex-1 justify-around items-start gap-2">
              <Text className="font-semibold">{item.name}</Text>
              <Text numberOfLines={2}>{item.description}</Text>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
};

export default RestaurantSection;
