import { View, Text, Image } from "react-native";

const RestaurantMenu = () => {
  return (
    <View className="flex-row p-2 mt-10 gap-2 bg-white rounded-2xl">
      <Image
        source={{
          uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtsH1dzimdiXeCSe8bsT3xNz1ZiyBrCFdc3IIEIFy2Fg&s=10",
        }}
        style={{ width: 100, height: 100, backgroundColor: "black", borderRadius: 20 }}
      />
      <View className="w-max flex-1 justify-around">
        <Text className="font-bold text-xl">ข้าวมันไก่ต้ม</Text>
        <Text>ข้าวมันไก่ต้มจาน</Text>
        <Text>50</Text>
      </View>
    </View>
  );
};

export default RestaurantMenu;
