import ButtonCustom from "@/components/ButtonCustom";
import CustomInput from "@/components/features/auth/CustomInput";
import { Link, useRouter } from "expo-router";
import { Text, View } from "react-native";

const register = () => {
  const router = useRouter();

  return (
    <View className="bg-white h-full gap-2 p-5 mt-5">
      <CustomInput label="ชื่อ - นามสกุล" placeHolder="กรอกชื่อ - นามสกุล" />
      <CustomInput
        label="อีเมล"
        keyboardType="email-address"
        placeHolder="กรอกอีเมล"
      />
      <CustomInput label="รหัสผ่าน" secureTextEntry placeHolder="กรอกรหัสผ่าน" />
      <View className="flex-row justify-center items-center gap-2 mt-2">
        <Text className="text-gray-400">มีบัญชีอยู่แล้ว?</Text>
        <Link href={"/(auth)/login"} style={{ color: "orange" }}>
          เข้าสู่ระบบ
        </Link>
      </View>
      <ButtonCustom
        bg="bg-orange-400"
        color="text-white"
        name="สมัครสมาชิก"
        onPress={() => router.replace("/login")}
      />
    </View>
  );
};

export default register;
