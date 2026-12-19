import { View, Text, Image } from "react-native";


type MenuRecommendProps = {
  className?: string;
  menuImage: string;
  name?: string;
  price?: number;
};

const MenuRecommend = ({ className, menuImage, name, price }: MenuRecommendProps) => {
  return (
    <View className={`${className} flex-1 gap-2`}>
      <View>
        <Image
          source={{ uri: menuImage }}
          style={{ width: 150, height: 150, borderRadius: 20 }}
          resizeMode="cover"
        />
        <Text>{name}</Text>
        <Text>{price}</Text>
      </View>
    </View>
  );
};

export default MenuRecommend;
