import ButtonCustom from "@/components/ButtonCustom";
import CustomInput from "@/components/features/auth/CustomInput";
import { Link, useRouter } from "expo-router";
import { Text, View } from "react-native";

const login = () => {
  const authen = true;
  const router = useRouter();

  return (
    <View className="bg-white h-full gap-2 p-5 mt-5">
      <CustomInput
        label="อีเมล"
        keyboardType="email-address"
        placeHolder="กรอกอีเมล"
      />

      <CustomInput label="รหัสผ่าน" placeHolder="กรอกรหัสผ่าน" secureTextEntry />

      {/* login btn */}
      <ButtonCustom
        bg="bg-orange-400"
        name="เข้าสู่ระบบ"
        color="text-white"
        onPress={() => router.replace("/")}
      />

      {/* if exits account */}
      <View className="justify-center items-center gap-2 mt-4">
        <View className="flex-row justify-center items-center gap-2">
          <Text className="text-gray-400">ยังไม่มีบัญชี?</Text>
          <Link href={"/(auth)/register"} style={{ color: "orange" }}>
            สมัครสมาชิก
          </Link>
        </View>
        <View className="justify-center items-center">
          <Text className="text-gray-400">หรือ</Text>
        </View>
      </View>

      {/* guest btn */}
      <ButtonCustom
        bg="bg-orange-400"
        name="สั่งโดยไม่สมัครสมาชิก"
        color="text-white"
        onPress={() => router.replace("/")}
      />
    </View>
  );
};

export default login;
