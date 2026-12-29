import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  Text,
  View,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

import CategoryCustom from "@/components/CategoryCustom";
import Header from "@/components/Header";
import categories from "@/mocks/categories";
import { useRestaurantStore } from "@/stores/useRestaurantStore";
import Ionicons from "@react-native-vector-icons/ionicons";
import { useRouter } from "expo-router";
import { useState } from "react";

const home = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [isLoading, setIsLoading] = useState(false);
  const restaurants = useRestaurantStore((s) => s.restaurants);

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-white items-center justify-center">
        <ActivityIndicator size="large" color="#F97316" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={["top"]} className="mb-4">
      <FlatList
        showsVerticalScrollIndicator={false}
        data={restaurants}
        renderItem={({ item, index }) => (
          <Pressable
            className="flex-row  gap-2 mx-4 p-2 mt-4 bg-white rounded-xl"
            onPress={() => router.push("/restaurants/[id]")}
          >
            <Image
              source={{ uri: item.image }}
              resizeMode="cover"
              style={{ width: 100, height: 100 }}
              className="rounded-xl"
            />
            <View className="flex-1 justify-around items-start">
              <Text className="font-bold text-xl">{item.name}</Text>
              <Text>{item.description}</Text>
              <View className="flex-row justify-start items-center gap-2">
                <Ionicons name="star" size={20} color={"#FDDA0D"} />
                <Text>{item.rating}</Text>
              </View>
            </View>
          </Pressable>
        )}
        ListHeaderComponent={
          <View>
            <Header title="Home" />
            <CategoryCustom categories={categories} />
          </View>
        }
        ListEmptyComponent={
          <View className="py-16 items-center">
            <Text className="text-gray-500">ไม่พบร้านอาหาร</Text>
          </View>
        }
        contentContainerStyle={{ paddingBottom: insets.bottom + 70 }}
      ></FlatList>
    </SafeAreaView>
  );
};

export default home;
