import Header from "@/components/Header";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const History = () => {
  return (
    <SafeAreaView edges={["top"]} className="flex-1">
      {/* header */}
      <Header showBack title="ประวัติการสั่งอาหารทั้งหมด" />

      <ScrollView className="p-4">
        {/* category */}
        <View className="flex-row gap-2">
          <Text className="px-3 py-1 text-orange-500 bg-orange-200 border border-orange-600 rounded-2xl">
            ทั้งหมด
          </Text>
          <Text className="px-3 py-1 border border-gray-400 rounded-2xl">
            สำเร็จ
          </Text>
          <Text className="px-3 py-1 border border-gray-400 rounded-2xl">
            ยกเลิก
          </Text>
        </View>

        {/* history card */}
        <View className="bg-white p-4 gap-2 rounded-lg mt-4">
          <View className="flex-row justify-between ">
            <Text className="font-bold">ร้านข้าวมันไก่ เอ้กอี้เอ้กเอ้ก</Text>
            <View className="bg-green-200 px-2 py-1 rounded-lg">
              <Text className="text-green-800 text-sm">สำเร็จ</Text>
            </View>
          </View>
          <View className="flex-row items-center gap-2">
            <Image
              source={{
                uri: "https://static.thairath.co.th/media/dFQROr7oWzulq5Fa6rpOetuLxWtDW4pGVxTIT2bhWuo8KUmcxGVIisEysxd9YsSVQ0b.jpg",
              }}
              style={{ width: 50, height: 50, borderRadius: 2 }}
            />
            <Image
              source={{
                uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQC1pKV_ntUu3sitVn1LoAWeEGB6VsleaxuXxk0oPl4GCojmfyWrDMhlfCD&s=10",
              }}
              style={{ width: 50, height: 50, borderRadius: 2 }}
            />

            <Text>ข้าวมันไก่ต้ม</Text>
            <Text>ข้าวหมกไก่</Text>
          </View>

          <View className="flex-row justify-between items-center">
            <Text>รวม 130</Text>

            <View className="flex-row gap-2 justify-center items-center">
              <Pressable>
                <Text className="text-gray-400">แจ้งปัญหา</Text>
              </Pressable>
              <Pressable className="bg-white border border-gray-400 p-2 rounded-xl">
                <Text>สั่งอีกครั้ง</Text>
              </Pressable>
              <Pressable className="bg-orange-500 p-2 rounded-xl">
                <Text className="text-white">ให้คะแนน</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default History;
