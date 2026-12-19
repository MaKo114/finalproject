import { useMemo } from "react";
import { ScrollView, Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import BackwardBtn from "@/components/ui/btn/BackwardBtn";
import MenuRecommend from "@/components/ui/restaurants/MenuRecommend";
import RestaurantCategories from "@/components/ui/restaurants/RestaurantCategories";
import RestaurantDetail from "@/components/ui/restaurants/RestaurantDetail";
import RestaurantCover from "@/components/ui/restaurants/RestaurantCover";
import ThemedView from "@/components/ui/ThemedView";
import restaurants from "@/mocks/restaurants";
import RestaurantMenu from "@/components/ui/restaurants/RestaurantMenu";

const COVER_URI =
  "https://img.wongnai.com/p/1920x0/2017/06/22/bbf899f7ab4341dea4aec6330c2afafd.jpg";
const MENU_URI =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtsH1dzimdiXeCSe8bsT3xNz1ZiyBrCFdc3IIEIFy2Fg&s=10";

const RestaurantPage = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const restaurantId = Array.isArray(id) ? id[0] : (id ?? "");
  const insets = useSafeAreaInsets();

  const selectedRestaurant = useMemo(
    () => restaurants.find((r) => r.id === restaurantId),
    [restaurantId],
  );

  if (!selectedRestaurant) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <Text>ไม่พบร้านอาหาร (id: {restaurantId || "none"})</Text>
      </View>
    );
  }

  return (
    <ThemedView safe={false} className="bg-slate-50">
      <RestaurantCover cover={COVER_URI} height={170} />
      <View
        pointerEvents="box-none"
        style={{
          position: "absolute",
          top: 0,
          left: 16,
          zIndex: 20,
          elevation: 20,
        }}
      >
        <BackwardBtn />
      </View>

      <ScrollView
        contentContainerStyle={{
          paddingTop: insets.top + 60,
          paddingBottom: insets.bottom + 24,
          paddingHorizontal: 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        <RestaurantDetail
          name={selectedRestaurant.name}
          rating={selectedRestaurant.rating}
          image={selectedRestaurant.image}
        />

        <RestaurantCategories className="mt-4" />
        <MenuRecommend
          className="mt-4"
          menuImage={MENU_URI}
          name="ข้าวมันไก่ต้ม"
          price={50}
        />

        <RestaurantMenu/>

      </ScrollView>
    </ThemedView>
  );
};

export default RestaurantPage;
