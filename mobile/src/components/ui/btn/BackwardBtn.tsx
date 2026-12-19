import { Pressable } from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";
import Octicons from "@react-native-vector-icons/octicons";
import { router } from "expo-router";

const BackwardBtn = () => {
  const insets = useSafeAreaInsets();
  return (
    <Pressable
      onPress={() => router.back()}
      hitSlop={10}
      style={{ top: insets.top + 8, left: 16 }}
      className="absolute w-10 h-10 rounded-full bg-black/45 items-center justify-center"
    >
      <Octicons name="chevron-left" size={22} color="#ffffff" />
    </Pressable>
  );
};

export default BackwardBtn;
