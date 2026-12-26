import Header from "@/components/Header";
import Ionicons from "@react-native-vector-icons/ionicons";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Notification = () => {
  return (
    <SafeAreaView edges={["top"]} className="flex-1">
      <Header showBack title="การแจ้งเตือน" />

      <View className="p-4">
        {/* category */}
        <View className="flex-row gap-2">
          <Text className="px-3 py-1 text-orange-500 bg-orange-200 border border-orange-600 rounded-2xl">
            ทั้งหมด
          </Text>
          <Text className="px-3 py-1 border border-gray-400 rounded-2xl">
            ออเดอร์
          </Text>
          <Text className="px-3 py-1 border border-gray-400 rounded-2xl">
            คืนเงิน
          </Text>
        </View>

        {/* date */}
        <Text className="font-bold mt-4">วันนี้</Text>

        {/* notification */}
        <View className="flex-row mt-4 p-4 gap-2 bg-white rounded-lg">
          <View className="justify-center items-center rounded-full w-16 h-16 bg-green-200">
            <Ionicons name="checkmark" size={26} color={"green"} />
          </View>
          <View>
            <Text className="font-bold">อาหารของคุณพร้อมรับแล้ว</Text>
            <Text className="text-gray-400">
              คิว A-042 ร้านข้าวมันไก่ เอ้กอี้เอ้กเอ้ก
            </Text>
            <Text className="text-gray-400">5 นาที่ที่แล้ว</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Notification;
