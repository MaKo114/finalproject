import { View, Text, Image } from "react-native";
import Octicons from "@react-native-vector-icons/octicons";

type Restaurant = {
  name?: string 
  image?: string 
  rating?: number 
}


const RestaurantDetail = ({name, image, rating}: Restaurant) => {
  return (
    <View className="flex justify-center items-start bg-white w-auto h-auto rounded-lg p-2">
      
      <View className="flex-row gap-4 p-2">
        <Image
          source={{
            uri: `${image}`,
          }}
          style={{ width: 90, height: 90, borderRadius: 10 }}
          resizeMode="cover"
        />
        <View className="flex-col gap-2">
          <Text className="font-bold text-2xl">{name}</Text>
          <View className="flex-row justify-start items-center gap-2">
            <Octicons name="star-fill" color={"#FDDA0D"} size={20}></Octicons>
            <Text className="text-[16px]">{rating}</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default RestaurantDetail;
