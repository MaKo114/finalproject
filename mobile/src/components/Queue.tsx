import Header from "@/components/Header";
import Ionicons from "@react-native-vector-icons/ionicons";
import { Image, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Queue = () => {
  const orderStatus = [
    { id: "1", state: "ชำระเงินแล้ว", datetime: "18 ก.ย. 2568 12:41 น." },
    { id: "2", state: "ร้านรับออเดอร์แล้ว", datetime: "12:41 น. คิว A-042" },
    {
      id: "3",
      state: "กำลังปรุงอาหาร",
      datetime: "เริ่ม 12:41 น. รอคิวประมาณ 8 - 10 นาที",
    },
    { id: "4", state: "พร้อมรับอาหาร", datetime: "เราจะแจ้งให้ทราบทันทีที่อาหารเสร็จ" },
    {
      id: "5",
      state: "รับอาหารแล้ว",
      datetime: "กรุณามารับภายใน 30 นาที หลังอาหารพร้อม",
    },
  ];

  return (
    <SafeAreaView edges={["top"]}>
      {/* Header */}
      <Header showBack title="คิวอาหารของคุณ" />

      <ScrollView className="p-4">
        {/* Queue */}
        <View className="bg-white rounded-lg p-4">
          <View className="justify-center items-center">
            <View className="bg-orange-100 rounded-lg px-4 mb-2">
              <Text className="font-bold text-yellow-600">กำลังปรุงอาหาร</Text>
            </View>
            <Text>ร้านข้าวมันไก่ เอ้กอี้เอ้กเอ้ก</Text>
            <Image
              source={{
                uri: "https://i.pinimg.com/736x/60/c1/4a/60c14a43fb4745795b3b358868517e79.jpg",
              }}
              resizeMode="cover"
              style={{ width: 200, height: 200 }}
            />

            <Text className="text-gray-400 mb-2">หมายเลขคิวของคุณ</Text>
            <Text className="font-bold text-orange-500 text-4xl">A-042</Text>
          </View>
        </View>

        {/* order status */}
        <View className="bg-white rounded-lg mt-4 p-4 gap-2">
          <Text className="font-bold">สถานะออเดอร์</Text>

          <View className="">
            {orderStatus.map((o) => (
              <View className="flex-row gap-2">
                <Ionicons name="checkmark-done-circle" size={24} />
                <View key={o.id}>
                  <Text className="font-bold">{o.state}</Text>
                  <Text>{o.datetime}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* detail order */}
        <View className="flex-row justify-between items-center mt-4 p-4 bg-white rounded-lg">
          <Text className="font-bold">
            ดูรายการอาหารที่สั่ง (2 รายการ) - 130 บาท
          </Text>
          <Ionicons name="chevron-down-outline" size={24} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Queue;
