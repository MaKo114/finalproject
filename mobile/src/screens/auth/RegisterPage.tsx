import RegisterForm from "@/components/features/auth/RegisterForm";
import { Link } from "expo-router";
import { View, Text, TouchableWithoutFeedback, Keyboard } from "react-native";

const RegisterPage = () => {
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <RegisterForm />
    </TouchableWithoutFeedback>
  );
};

export default RegisterPage;
