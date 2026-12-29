import ButtonCustom from "@/components/ButtonCustom";
import Ionicons from "@react-native-vector-icons/ionicons";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const PaymentComplete = () => {
  return (
    <SafeAreaView edges={["top"]} className="flex-1">
      <View className="p-4">
        {/* check icon */}
        <View className="่justify-center items-center gap-2">
          <Ionicons name="checkmark-done-circle" size={100} color={"green"} />
          <Text className="font-bold text-3xl">ชำระเงินสำเร็จ</Text>
          <Text className="text-gray-400">
            ชำระร้านข้าวมันไก่เรียบร้อย ยังเหลืออีก 1 ร้าน
          </Text>
        </View>

        {/* detail payment */}
        <View className="gap-4 mt-4 p-4 bg-white rounded-lg">
          <View className="justify-center items-center gap-2 border-b-2 border-gray-200">
            <Text>ยอดที่ชำระ</Text>
            <Text className="font-bold text-5xl text-orange-500">
              {"\u0E3F"}130
            </Text>
          </View>

          <View className="flex-row justify-between border-b-gray-200 border-b-2">
            <View>
              <Text>เลขคิว</Text>
              <Text>ร้านค้า</Text>
              <Text>เวลาชำระ</Text>
              <Text>ช่องทางชำระ</Text>
            </View>
            <View className="justify-end items-end">
              <Text>A-042</Text>
              <Text>ร้านข้าวมันไก่ เอ้กอี้เอ้กเอ้ก</Text>
              <Text>18 ก.ย. 2568 12:41 น.</Text>
              <Text>พร้อมเพย์ (QR)</Text>
            </View>
          </View>

          <Text className="text-gray-400">ข้าวมันไก่ต้ม x1, ข้าวหมกไก่ทอด x1</Text>
        </View>

        {/* btn */}
        <ButtonCustom
          name={`ชำระร้านถัดไป ${"\u0E3F"} 70`}
          bg="bg-orange-500 text-white"
          color="text-white"
        />
        <ButtonCustom
          name={`ชำระร้านถัดไป ${"\u0E3F"} 70`}
          bg="bg-white"
          color="text-black"
        />
      </View>
    </SafeAreaView>
  );
};

export default PaymentComplete;
