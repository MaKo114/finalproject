import LoginForm from "@/components/features/auth/LoginForm";
import ThemedView from "@/components/ui/ThemedView";
import { Link } from "expo-router";
import { View, Text, Keyboard, TouchableWithoutFeedback } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const LoginPage = () => {
  const insets = useSafeAreaInsets();

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <LoginForm />
    </TouchableWithoutFeedback>
  );
};

export default LoginPage;
