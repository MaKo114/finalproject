import Ionicons from "@react-native-vector-icons/ionicons";
import { useState } from "react";
import { Platform, Pressable, Text, TextInput, View } from "react-native";

type CustomInputProps = {
  placeHolder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  label: string;
  secureTextEntry?: boolean;
  keyboardType?: "default" | "email-address" | "numeric" | "phone-pad";
};

const CustomInput = ({
  placeHolder,
  value,
  onChangeText,
  label,
  secureTextEntry = false,
  keyboardType = "default",
}: CustomInputProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const isSecure = secureTextEntry && !isPasswordVisible;

  return (
    <View className="w-full">
      <Text>{label}</Text>
      <View
        className={`flex-row items-center rounded-lg border mt-2 bg-white ${
          isFocused ? "border-orange-400" : "border-gray-400"
        }`}
      >
        <TextInput
          autoCapitalize="none"
          autoCorrect={false}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={isSecure}
          keyboardType={keyboardType}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeHolder}
          placeholderTextColor={"#888"}
          className={`flex-1 text-gray-900 ${
            Platform.OS === "ios" ? "px-4 py-3.5" : "px-3.5 py-2.5"
          }`}
        />

        {secureTextEntry && (
          <Pressable
            className="px-3 py-2 active:opacity-70"
            onPress={() => setIsPasswordVisible((prev) => !prev)}
            hitSlop={8}
          >
            <Ionicons
              name={isPasswordVisible ? "eye" : "eye-off"}
              size={20}
              color="#6B7280"
            />
          </Pressable>
        )}
      </View>
    </View>
  );
};

export default CustomInput;
