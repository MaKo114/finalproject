import Header from "@/components/Header";
import Ionicons from "@react-native-vector-icons/ionicons";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ConfirmOrder = () => {
  const orders = [
    {
      id: "1",
      name: "ร้านข้าวมันไก่ เอ้กอี้เอ้กเอ้ก",
      menu: [
        {
          id: "1",
          name: "ข้าวมันไก่ต้ม",
          options: [
            { id: "1", name: "พิเศษ", price: 10 },
            { id: "2", name: "ไข่ดาว", price: 15 },
          ],
          quantity: 1,
          price: 50.0,
        },
        { id: "2", name: "ข้าวมันไก่ทอด", quantity: 1, price: 55.0 },
      ],
    },
    {
      id: "2",
      name: "ร้านน้ำ by พี่เอ",
      menu: [{ id: "1", name: "ชานมไข่มุก", quantity: 2, price: 35.0 }],
    },
  ];

  return (
    <SafeAreaView edges={["top"]} className="flex-1">
      <Header showBack title="ยืนยันการสั่งอาหาร"></Header>

      <ScrollView className="p-4">
        {/* Food receiving location */}
        <View>
          <View className="flex-row gap-2 bg-white p-6 rounded-lg justify-start items-center">
            <Ionicons name="location-outline" size={24} />
            <Text className="font-bold">{"โรงอาหาร A"}</Text>
          </View>

          {/* menu list */}
          <View className="mt-4 p-6 bg-white gap-2">
            <View className="flex-row justify-between">
              <Text className="text-base font-bold">รายการอาหาร</Text>
              <Text>{orders.length} ร้าน</Text>
            </View>

            {/* detail */}
            <View className="gap-4">
              {orders.map((item) => (
                <View key={item.id}>
                  <View className="flex-row gap-2">
                    <View className="bg-orange-500 w-5 h-5 rounded-full"></View>
                    <Text>{item.name}</Text>
                  </View>

                  {item.menu.map((m) => (
                    <View
                      key={m.id}
                      className="flex-row justify-between items-center"
                    >
                      <View className="flex-row gap-2">
                        <Text>{m.quantity}x</Text>
                        <Text>{m.name}</Text>
                        {m.options?.map((o) => (
                          <View>
                            <Text>{o.name}</Text>
                          </View>
                        ))}
                      </View>
                      <Text>
                        {"\u0E3F"}
                        {m.price * m.quantity}
                      </Text>
                    </View>
                  ))}
                  {/*  */}
                  <View className="justify-center items-end">
                    <Text>{"\u0E3F"}105</Text>
                  </View>
                </View>
              ))}
            </View>

            {/* total price */}
            <View className="flex-row justify-between items-center mt-4">
              <Text className="font-bold ">ยอดสุทธิ</Text>
              <Text className="font-bold text-xl">{"\u0E3F"}210</Text>
            </View>

            {/* payment method */}
            <View className="mt-4">
              <Text className="font-bold">วิธีชำระเงิน</Text>
              <Text>scan qr code</Text>
              <Text>card</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ConfirmOrder;
