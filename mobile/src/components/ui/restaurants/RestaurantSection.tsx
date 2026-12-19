import { View, Text, FlatList, Image, Pressable } from "react-native";
import Octicons from "@react-native-vector-icons/octicons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

// mock
import restaurants from "@/mocks/restaurants";

const RestaurantSection = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View className="flex-1">
      <FlatList
        data={restaurants}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          paddingBottom: insets.bottom - 20,
        }}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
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
              <Text>{item.description}</Text>
              <View className="flex-row justify-center items-center gap-2">
                <Octicons
                  name="star-fill"
                  size={14}
                  color={"#FDDA0D"}
                ></Octicons>
                <Text>{item.rating}</Text>
              </View>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
};

export default RestaurantSection;
