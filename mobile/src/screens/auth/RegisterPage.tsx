import RegisterForm from "@/components/features/auth/RegisterForm";
import { Link } from "expo-router";
import { View, Text, TouchableWithoutFeedback, Keyboard } from "react-native";

const RegisterPage = () => {
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View>
        <RegisterForm />
        <View className="flex justify-center items-center">
          <Link href={"/(auth)/login"}>มีบัญขีอยู่แล้ว ?</Link>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default RegisterPage;
