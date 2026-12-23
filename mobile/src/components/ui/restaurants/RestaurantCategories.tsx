import { View, Text } from "react-native";

const RestaurantCategories = ({ className }: any) => {
  return (
    
    <View className={`${className} flex-row gap-2`}>
      <View className="bg-white p-2 rounded-3xl">
        <Text>เมนูแนะนำ</Text>
      </View>

      <View className="bg-white p-2 rounded-3xl">
        <Text>ข้าวมันไก่ต้ม</Text>
      </View>

      <View className="bg-white p-2 rounded-3xl">
        <Text>ข้าวมันไก่ทอด</Text>
      </View>

      <View className="bg-white p-2 rounded-3xl">
        <Text>ข้าวหมกไก่</Text>
      </View>
    </View>
  );
};

export default RestaurantCategories;
