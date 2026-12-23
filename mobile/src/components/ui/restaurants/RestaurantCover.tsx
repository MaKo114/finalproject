import { Image, View } from "react-native";

type RestaurantCoverProps = {
  cover: string;
  height?: number;
};

const RestaurantCover = ({ cover, height }: RestaurantCoverProps) => {
  return (
    <View
      style={{ height }}
      className="absolute top-0 left-0 right-0 overflow-hidden"
      pointerEvents="none"
    >
      <Image
        source={{ uri: cover }}
        style={{ width: "100%", height: "100%" }}
        resizeMode="cover"
      />
    </View>
  );
};

export default RestaurantCover;
