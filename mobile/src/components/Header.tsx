import { HeaderProps } from "@/constants/header";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

const Header = ({ showBack, title, showSearch }: HeaderProps) => {
  const router = useRouter();

  return (
    <View className="flex-row gap-4 items-center p-4 bg-white">
      {/* back btn */}
      {showBack && (
        <Pressable onPress={() => router.push("..")}>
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
  );
};

export default Header;
