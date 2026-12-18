import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  useColorScheme,
  Pressable,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { Colors } from "@/constants/color";
import ThemedButton from "@/components/ui/ThemedButton";
import { Octicons } from "@react-native-vector-icons/octicons";
import ThemedView from "@/components/ui/ThemedView";

const LoginForm = () => {
  const colorScheme = useColorScheme() === "dark" ? "dark" : "light";
  const theme = Colors[colorScheme] ?? Colors.light;

  const GOBE_URL = "http://10.0.2.2:8080";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitForm = async (email: string, password: string) => {
    try {
      const response = await fetch(`${GOBE_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password: password.trim(),
        }),
      });

      const data = await response.json();
      console.log(data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <View className="bg-red-200">
      <Text>อีเมล</Text>
      <View className="flex-row border justify-between items-center px-2">
        <TextInput
          placeholder="อีเมล"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          className="flex-1"
        />
      </View>

      <Text>รหัสผ่าน</Text>
      <View className="flex-row border justify-between items-center px-2">
        <TextInput
          placeholder="รหัสผ่าน"
          value={password}
          onChangeText={setPassword}
          keyboardType="default"
          secureTextEntry
          autoCapitalize="none"
          autoCorrect={false}
          className="flex-1"
        />

        <Octicons name="eye" size={16} />
      </View>

      <ThemedButton
        label="เข้าสู่ระบบ"
        onPress={() => submitForm(email, password)}
      />
    </View>
  );
};

export default LoginForm;
