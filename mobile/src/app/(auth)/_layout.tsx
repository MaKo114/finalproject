import { Slot } from "expo-router";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const AuthLayout = () => {
  const insets = useSafeAreaInsets();

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-white"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        className="flex-1"
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View
          style={{ paddingTop: insets.top + 28 }}
          className="bg-orange-500 px-6 pb-14 min-h-[210px] justify-end"
        ></View>

        <View className="flex-1 bg-white rounded-t-[32px] -mt-7  overflow-hidden">
          <Slot />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default AuthLayout;
