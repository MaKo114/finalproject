import ButtonCustom from "@/components/ButtonCustom";
import Header from "@/components/Header";
import { useCartStore } from "@/stores/useCartStore";
import { Link, useRouter } from "expo-router";
import { Image, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Cart = () => {
  const router = useRouter();
  const cartGroups = useCartStore((s) => s.cartGroups);
  const clearCart = useCartStore((s) => s.clearCart);

  if (cartGroups.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
        <Header showBack title="รายการอาหารทั้งหมด" />
        <View className="flex-1 items-center justify-center p-6">
          <Text className="text-gray-500 text-base">ยังไม่มีสินค้าในตะกร้า</Text>
          <Link href={"/"} style={{ color: "#f97316" }}>
            เลือกดูอาหาร
          </Link>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={["top"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 32 }}
        className="p-4 gap-4"
      >
        {cartGroups.map((group) => {
          const groupTotal = group.items.reduce(
            (sum, menu) => sum + menu.unitPrice * menu.qty,
            0,
          );

          return (
            <View
              key={group.restaurantId}
              className="bg-white p-3 rounded-xl gap-3"
            >
              {/* restaurant name */}
              <View className="flex-row justify-between items-center border-b border-gray-100 pb-2">
                <Text className="font-bold text-base text-gray-900">
                  {group.restaurantName}
                </Text>
                <Text className="text-orange-500 font-bold">แก้ไข</Text>
              </View>

              {/* card menu list */}
              {group.items.map((menu) => (
                <View
                  key={menu.lineId}
                  className="flex-row justify-between items-start gap-3"
                >
                  <View className="flex-row gap-3 flex-1">
                    <Image
                      source={{
                        uri: "https://rasamalaysia.com/wp-content/uploads/2024/11/chicken-rice-thumb.jpg",
                      }}
                      style={{ width: 84, height: 84, borderRadius: 10 }}
                    />
                    <View className="flex-1 gap-1">
                      <Text className="font-semibold text-gray-900">
                        {menu.name}
                      </Text>

                      {menu.options.length > 0 && (
                        <Text className="text-gray-500">
                          {menu.options.map((opt) => opt.name).join(", ")}
                        </Text>
                      )}

                      {!!menu.note && (
                        <Text className=" text-orange-500">
                          หมายเหตุ: {menu.note}
                        </Text>
                      )}
                    </View>
                  </View>

                  <View className="items-end justify-between gap-2">
                    <Text className="text-base font-bold text-gray-900">
                      ฿{menu.unitPrice * menu.qty}
                    </Text>
                    <View className="bg-orange-500 rounded-full px-2.5 py-0.5">
                      <Text className="text-white text-xs font-bold">
                        {menu.qty}
                      </Text>
                    </View>
                  </View>
                </View>
              ))}

              <View className="flex-row justify-between items-center border-t border-gray-100 pt-2">
                <Text className="text-sm text-gray-600">ยอดรวมร้านนี้</Text>
                <Text className="text-base font-bold text-orange-500">
                  ฿{groupTotal}
                </Text>
              </View>

              <ButtonCustom
                bg="bg-orange-500"
                color="text-white"
                name="สรุปคำสั่งซื้อ"
                onPress={() =>
                  router.push({
                    pathname: "/orders/[id]",
                    params: { id: group.restaurantId },
                  })
                }
              />

              <ButtonCustom
                bg="bg-gray-200"
                color="text-gray-700"
                name="ล้างตะกร้าทั้งหมด"
                onPress={clearCart}
              />
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Cart;
