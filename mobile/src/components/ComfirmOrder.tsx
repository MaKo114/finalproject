import Header from "@/components/Header";
import Ionicons from "@react-native-vector-icons/ionicons";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ButtonCustom from "./ButtonCustom";

const ConfirmOrder = () => {
  const [diningType, setDiningType] = useState("dine-in");

  return (
    <SafeAreaView edges={["top"]} className="flex-1">
      <Header showBack title="ยืนยันการสั่งอาหาร"></Header>

      <ScrollView className="p-4">
        {/* Food receiving location */}
        <View>
          <View className="flex-row gap-2 bg-white p-6 rounded-lg justify-start items-center">
            <View className="justify-center w-10 h-10 items-center bg-orange-200 rounded-full ">
              <Ionicons name="location-outline" size={24} color={"#f97316"} />
            </View>
            <Text className="font-bold text-xl">{"รับที่ โรงอาหาร A"}</Text>
          </View>

          {/* dine in or take away */}

          <View className="flex flex-row gap-2 p-4 bg-white mt-4 rounded-lg">
            <Pressable
              onPress={() => setDiningType("dine-in")}
              className={`flex-1 justify-center
              p-4 rounded-lg border ${diningType == "dine-in" ? "border-orange-500 bg-orange-200" : "bg-white border border-gray-200"} `}
            >
              <Text
                className={`${diningType == "dine-in" ? "text-orange-700" : "text-gray-700"}`}
              >
                ทานที่ร้าน
              </Text>
              <Text
                className={`text-sm ${diningType == "dine-in" ? "text-orange-700" : "text-gray-400"}`}
              >
                ใช้ภาชนะของร้าน
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setDiningType("take-away")}
              className={`flex-1 justify-center  p-4 rounded-lg ${diningType == "take-away" ? "border border-orange-500 bg-orange-200" : "bg-white border border-gray-200"}`}
            >
              <Text
                className={`${diningType == "take-away" ? "text-orange-700" : "text-gray-700"}`}
              >
                กลับบ้าน
              </Text>
              <Text
                className={`text-sm ${diningType == "take-away" ? "text-orange-700" : "text-gray-400"}`}
              >
                ใส่กล่อง
              </Text>
            </Pressable>
          </View>

          {/* order list */}
          <View className="mt-4 p-4 gap-2 bg-white rounded-lg">
            <View className="flex-row justify-between items-center">
              <Text className="font-bold text-xl">รายการอาหาร</Text>
              <Text>{"2 ร้าน"}</Text>
            </View>

            {/* each order and restaurant */}

            <View>
              <Text className="font-bold text-lg">ร้านข้าวมันไก่ เอ้กอี้เอ้กเอ้ก</Text>
              <View className=" gap-1 ">
                {/* entry */}
                <View className="flex-row justify-between items-center">
                  <Text>1x ข้าวมันไก่ต้ม</Text>
                  <Text>75</Text>
                </View>
                <View className="flex-row justify-between items-center">
                  <Text>1x ข้าวมันไก่ต้ม</Text>
                  <Text>75</Text>
                </View>
                {/* end */}
                <View className="flex-row justify-between items-center pb-2 border-gray-200 border-b-2">
                  <Text>รวมร้านนี้</Text>
                  <Text className="font-bold">130</Text>
                </View>
              </View>
            </View>

            {/* second restaurant */}
            <View>
              <Text className="font-bold text-lg">ร้านน้ำ by พี่เอ</Text>
              <View className="gap-1 mt-1">
                {/* entry */}
                <View className="flex-row justify-between items-center">
                  <Text>2x ชานมไข่มุก</Text>
                  <Text>70</Text>
                </View>
                {/* end */}
                <View className="flex-row justify-between items-center pb-2 border-gray-200 border-b-2">
                  <Text>รวมร้านนี้</Text>
                  <Text className="font-bold">70</Text>
                </View>
              </View>
            </View>

            <View className="flex-row justify-between items-center">
              <Text className="font-bold text-lg">ยอดสุทธิ</Text>
              <Text className="font-bold text-2xl">300</Text>
            </View>
          </View>

          {/* payment method */}
          <View className="bg-white mt-4 p-4 gap-2 rounded-lg">
            <Text className="font-bold text-xl">วิธีการชำระเงิน</Text>
            <View className="bg-orange-200 px-4 py-2 rounded-lg border border-orange-700">
              <Text className="font-bold text-lg">พร้อมเพย์ (QR)</Text>
              <Text>จะได้รับ QR แยกตามร้าน 2 ใบ</Text>
            </View>
          </View>

          {/* comfirm order btn */}
          <ButtonCustom
            name="ยืนยันการสั่งอาหาร"
            color="text-white"
            bg="bg-orange-500"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ConfirmOrder;
