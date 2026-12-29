import Header from "@/components/Header";
import { Text, View } from "react-native";

const cart = () => {
  return (
    <View>
      <Header showBack showProfile title="cart" />
      <Text>cart</Text>
    </View>
  );
};

export default cart;
