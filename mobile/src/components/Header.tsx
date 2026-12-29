import { HeaderProps } from "@/constants/header";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

const Header = ({
  showBack,
  title,
  showSearch,
  showCart,
  showProfile,
}: HeaderProps) => {
  const router = useRouter();

  return (
    <View className="flex-row justify-between items-center p-4 bg-white">
      {/* back btn */}
      <View className="flex-row justify-start items-center gap-4">
        {showBack && (
          <Pressable onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} />
          </Pressable>
        )}

        {/* title */}
        {title && (
          <View>
            <Text className="font-bold">{title}</Text>
          </View>
        )}
      </View>

      {/* Cart btn */}
      <View>
        {showCart && (
          <Pressable onPress={() => router.push("/(tabs)/cart")}>
            <Ionicons name="bag-outline" size={24} />
          </Pressable>
        )}
        {showProfile && (
          <Pressable onPress={() => router.push("/(tabs)/cart")}>
            <Ionicons name="person" size={24} />
          </Pressable>
        )}
      </View>
    </View>
  );
};

export default Header;
