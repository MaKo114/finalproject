import LoginForm from "@/components/features/auth/LoginForm";
import ThemedView from "@/components/ui/ThemedView";
import { Link } from "expo-router";
import { View, Text, Keyboard, TouchableWithoutFeedback } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const LoginPage = () => {
  const insets = useSafeAreaInsets();

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ThemedView safe className=" justify-center mx-4 px-4">
        <LoginForm />
        <View className="flex justify-center items-center">
          <Link href={"/(auth)/register"}>ยังไม่ได้สมัครสมาชิก ?</Link>
        </View>
      </ThemedView>
    </TouchableWithoutFeedback>
  );
};

export default LoginPage;
