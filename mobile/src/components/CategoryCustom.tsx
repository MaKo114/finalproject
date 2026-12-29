import { categoriesType } from "@/mocks/categories";
import { FlatList, Pressable, Text, View } from "react-native";
type CategoryCustomProps = {
  categories: categoriesType[];
};

const CategoryCustom = ({ categories }: CategoryCustomProps) => {
  return (
    <View className="flex-row gap-2 mt-4 px-4">
      <FlatList
        data={categories}
        contentContainerStyle={{ gap: 8 }}
        renderItem={({ item, index }) => (
          <Pressable className="p-2 bg-white rounded-xl border border-gray-500">
            <Text>{item.name}</Text>
          </Pressable>
        )}
        horizontal
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

export default CategoryCustom;
