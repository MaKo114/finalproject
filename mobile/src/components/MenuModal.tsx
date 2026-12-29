import { useCartStore } from "@/stores/useCartStore";
import Ionicons from "@react-native-vector-icons/ionicons";
import { Checkbox } from "expo-checkbox";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ButtonCustom from "./ButtonCustom";

const toppings = [
  { id: "1", name: "ไก่ทอด", value: 15 },
  { id: "2", name: "ไก่ย่าง", value: 10 },
  { id: "3", name: "พิเศษ", value: 10 },
];

const MenuModal = () => {
  const payload = {
    restaurantId: "1",
    restaurantName: "ร้านข้าวมันไก่ เอ้กอี้เอ้กเอ้ก",
    items: [
      {
        lineId: String(Date.now()), // หรือ crypto.randomUUID() / uuid
        menuId: "menu-1",
        name: "ข้าวมันไก่ต้ม",
        basePrice: 50,
        unitPrice: 65,
        qty: 1,
        note: "แยกน้ำจิ้ม",
        options: [{ id: "1", name: "ไก่ทอด", priceDelta: 15 }],
      },
    ],
  };
  const [selectedToppings, setSelectedToppings] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const addToCart = useCartStore((s) => s.addMenuToCart);

  const toggleTopping = (id: string) => {
    setSelectedToppings((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <View className="flex-1 bg-white">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
          className="flex-1"
        >
          {/* cover + close btn */}
          <View className="relative">
            <Image
              source={{
                uri: "https://www.eatingthaifood.com/wp-content/uploads/2014/08/thai-khao-man-gai-recipe-1.jpg",
              }}
              style={{ width: "100%", height: 220 }}
              resizeMode="cover"
            />

            <Pressable
              onPress={() => router.back()}
              hitSlop={8}
              style={{ top: insets.top + 8, left: 16 }}
              className="absolute w-10 h-10 rounded-full bg-black/55 items-center justify-center active:opacity-80"
            >
              <Ionicons name="close" color="#FFFFFF" size={22} />
            </Pressable>
          </View>

          {/* menu */}

          <View className="p-4">
            <Text className="font-bold text-2xl text-gray-900">ข้าวไก่ต้ม</Text>
            <Text className="font-bold text-xl text-orange-500 mt-1">฿50</Text>
            <Text className="text-gray-600 mt-2 leading-5">
              “ข้าวมันไก่” อาหารจานเดียวเร่งด่วนกินง่ายกินเมื่อไหร่ทั้งอิ่มทั้งฟิน
              เมนูจานโปรดของใครหลาย ๆ คน ที่จริงทำไม่ยากเลยนะคะ
              แต่ต้องมีเคล็ดลับในการทำเล็ก ๆ น้อย ๆ
            </Text>

            {/* topping */}
            <View className="mt-5 gap-3">
              <Text className="font-bold text-base text-gray-900">ท็อปปิ้ง</Text>
              <View className="gap-3">
                {toppings.map((item) => {
                  const checked = selectedToppings.includes(item.id);

                  return (
                    <Pressable
                      key={item.id}
                      onPress={() => toggleTopping(item.id)}
                      className="flex-row items-center gap-3 py-1"
                    >
                      <Checkbox
                        value={checked}
                        onValueChange={() => toggleTopping(item.id)}
                        color={checked ? "#F97316" : undefined}
                      />
                      <View className="flex-1 flex-row justify-between items-center">
                        <Text className="text-gray-800">{item.name}</Text>
                        <Text className="text-gray-600">+{item.value}</Text>
                      </View>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* note */}
            <View className="mt-5 gap-2">
              <Text className="font-bold text-base text-gray-900">หมายเหตุ</Text>
              <TextInput
                value={note}
                onChangeText={setNote}
                maxLength={150}
                textAlignVertical="top"
                multiline
                placeholder="เช่น ไม่เอาหนัง แยกน้ำจิ้ม"
                placeholderTextColor="#9CA3AF"
                style={{ minHeight: 100 }}
                className="border border-gray-300 rounded-xl p-3.5 text-gray-900 bg-white"
              />
            </View>

            {/* add to cart btn */}
            <ButtonCustom
              name="เพิ่มลงตะกร้า"
              bg={`bg-orange-500`}
              color="text-white"
              onPress={() => {
                addToCart(payload);
                router.back();
              }}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default MenuModal;
