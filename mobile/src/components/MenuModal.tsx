import Ionicons from "@react-native-vector-icons/ionicons";
import { Checkbox } from "expo-checkbox";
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
import { SafeAreaView } from "react-native-safe-area-context";

const toppings = [
  { id: "1", name: "ไก่ทอด", value: 15 },
  { id: "2", name: "ไก่ย่าง", value: 10 },
  { id: "3", name: "พิเศษ", value: 10 },
];

const MenuModal = () => {
  const [isChecked, setChecked] = useState(false);

  return (
    <SafeAreaView edges={["top"]} className="flex-1">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {/* close btn */}

        <View className="relative">
          {/* cover */}
          <Image
            source={{
              uri: "https://www.eatingthaifood.com/wp-content/uploads/2014/08/thai-khao-man-gai-recipe-1.jpg",
            }}
            style={{ width: "100%", height: 200 }}
            resizeMode="cover"
          />
          <View className="absolute top-2 left-2 rounded-full bg-black/50 items-center justify-center">
            <Ionicons name="close" color={"white"} size={24} />
          </View>
        </View>

        {/* menu */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          className="p-4"
        >
          <Text className="font-bold text-2xl">ข้าวไก่ต้ม</Text>
          <Text className="font-bold text-xl">{"\u0E3F"}50</Text>
          <Text className="">
            “ข้าวมันไก่” อาหารจานเดียวเร่งด่วนกินง่ายกินเมื่อไหร่ทั้งอิ่มทั้งฟิน
            เมนูจานโปรดของใครหลาย ๆ คน ที่จริงทำไม่ยากเลยนะคะ แต่ต้องมีเคล็ดลับในการทำเล็ก
            ๆ น้อย ๆ
          </Text>

          {/* topping */}
          <View className="mt-4 gap-2">
            <Text className="font-bold">ท็อปปิ้ง</Text>
            <View className="gap-2">
              {toppings.map((item) => (
                <View key={item.id} className="flex-row gap-2">
                  <Checkbox
                    value={isChecked}
                    onValueChange={setChecked}
                    color={isChecked ? "#4630EB" : undefined}
                  />
                  <View className="flex-1 flex-row justify-between">
                    <Text>{item.name}</Text>
                    <Text>+{item.value}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          {/* note */}
          <View className="mt-4 gap-2">
            <Text className="font-bold">หมายเหตุ</Text>
            <TextInput
              maxLength={150}
              textAlignVertical="top"
              multiline
              style={{ minHeight: 100 }}
              className="border rounded-md p-5"
            ></TextInput>
          </View>

          {/* add to cart btn */}
          <Pressable
            className="bg-orange-400 justify-center items-center mt-4"
            style={{ width: "100%", height: "50", borderRadius: 20 }}
          >
            <Text className="font-bold text-white">เพิ่มลงตะกร้า</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default MenuModal;
