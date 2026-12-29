import ButtonCustom from "@/components/ButtonCustom";
import Header from "@/components/Header";
import { useRouter } from "expo-router";
import { Image, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Cart = () => {
  const router = useRouter();
  return (
    <SafeAreaView className="flex-1" edges={["top"]}>
      <Header showBack title="รายการอาหารทั้งหมด" />

      <ScrollView showsVerticalScrollIndicator={false} className="p-4 ">
        <View className="bg-white p-2 rounded-md gap-2">
          {/* restaurant name */}
          <View className="flex-1 flex-row justify-between">
            <Text className="font-bold">ร้านข้าวมันไก่เอ้กอี้เอ้กเอ้ก</Text>
            <Text className="text-orange-500 font-bold">แก้ไข</Text>
          </View>

          {/* card menu list */}
          <View className="flex-row justify-between">
            <View className="flex-row gap-2">
              <Image
                source={{
                  uri: "https://rasamalaysia.com/wp-content/uploads/2024/11/chicken-rice-thumb.jpg",
                }}
                style={{ width: 90, height: 90, borderRadius: 10 }}
              />
              <View className="">
                <Text>ข้าวไก่ต้ม</Text>
                <Text>พิเศษ</Text>
                <Text>ทานที่ร้าน</Text>
                <Text>หมายเหตุ: ไม่เอาหนังไก่ครับ</Text>
              </View>
            </View>

            <View className="justify-between">
              <Text className="text-xl">60</Text>
              <View className="bg-orange-500 rounded-full">
                <Text className="text-center text-white">1</Text>
              </View>
            </View>
          </View>
          {/* end */}
        </View>

        <ButtonCustom
          bg="bg-orange-500"
          color="text-white"
          name="สรุปคำสั่งซื้อ"
          onPress={() => router.push("/orders/[id]")}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default Cart;
