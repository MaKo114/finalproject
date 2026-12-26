import Header from "@/components/Header";
import { Image, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const RestaurantReview = () => {
  return (
    <SafeAreaView edges={["top"]} className="flex-1">
      {/* header */}
      <Header showBack title="รีวิว" />

      <View className="p-4">
        {/* review score */}
        <View className="flex-row justify-around  items-center p-4 bg-white rounded-lg ">
          <View className="justify-center items-center">
            <Text>4.8</Text>
            <Text>* * * * *</Text>
            <Text>128 รีวิว</Text>
          </View>
          <View>
            <Text>5* ---------------------------</Text>
            <Text>4* ---------------------------</Text>
            <Text>3* ---------------------------</Text>
            <Text>2* ---------------------------</Text>
            <Text>1* ---------------------------</Text>
          </View>
        </View>

        {/* category */}
        <View className="mt-4">
          <Text>ทั้งหมด</Text>
        </View>

        {/* comment list */}
        <View className="bg-white rounded-lg p-4 mt-4">
          <Image
            source={{
              uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSE2NaGU2XpIRLw44_FHQmfYcNRBGkwEJ33VtXlfo7elvw-eGQm9irYLTo&s=10",
            }}
            style={{ width: 0, height: 40 }}
          />
          <Text>Name Surname</Text>
        </View>
      </View>

      <Text>order</Text>
    </SafeAreaView>
  );
};

export default RestaurantReview;
