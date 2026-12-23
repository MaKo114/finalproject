import { HeaderProps } from "@/constants/header";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { Text, View } from "react-native";

const Header = ({ showBack, title, showSearch }: HeaderProps) => {
  return (
    <View className="flex-row gap-4 items-center px-4 py-3 bg-white">
      {/* back btn */}
      {showBack && (
        <View>
          <Ionicons name="arrow-back" size={24} />
        </View>
      )}

      {/* title */}
      {title && (
        <View>
          <Text>{title}</Text>
        </View>
      )}
    </View>
  );
};

export default Header;
