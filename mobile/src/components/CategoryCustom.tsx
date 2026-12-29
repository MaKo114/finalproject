import categories from "@/mocks/categories";
import { Text, View } from "react-native";
type CategoryCustomProps = {};

const CategoryCustom = () => {
  return (
    <View>
      {categories.map((item) => (
        <View key={item.id}>
          <Text>{item.name}</Text>
        </View>
      ))}
    </View>
  );
};

export default CategoryCustom;
